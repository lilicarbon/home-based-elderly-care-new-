import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Share2, Image as ImageIcon, Send, Loader2, Shield } from 'lucide-react';
import { supabase } from '../supabase/client';
import { uploadPostImage } from '../utils/upload';
import type { Database } from '../supabase/types';

type Post = Database['public']['Tables']['posts']['Row'] & {
  profiles?: {
    name: string;
    avatar_url: string | null;
  } | null;
};

interface CommunityProps {
  onShowRules?: () => void;
}

export function Community({ onShowRules }: CommunityProps) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPostContent, setNewPostContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [publishing, setPublishing] = useState(false);
  const [selectedImages, setSelectedImages] = useState<File[]>([]);

  useEffect(() => {
    fetchPosts();
  }, []);

  async function fetchPosts() {
    try {
      const { data, error } = await supabase
        .from('posts')
        .select(`
          *,
          profiles (
            name,
            avatar_url
          )
        `)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching posts:', error);
      } else {
        setPosts(data || []);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  }

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      setSelectedImages(Array.from(files).slice(0, 9));
    }
  };

  const handlePublish = async () => {
    if (!newPostContent.trim()) return;
    
    setPublishing(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      let imageUrls: string[] = [];
      if (user && selectedImages.length > 0) {
        const uploadPromises = selectedImages.map(file => uploadPostImage(file, user.id));
        const results = await Promise.all(uploadPromises);
        imageUrls = results.filter((url): url is string => url !== null);
      }

      const { error } = await supabase
        .from('posts')
        .insert({
          user_id: user?.id,
          content: newPostContent,
          images: imageUrls.length > 0 ? imageUrls : null,
          likes_count: 0,
          comments_count: 0,
        });

      if (error) {
        console.error('Error creating post:', error);
        alert('发布失败，请重试');
      } else {
        setNewPostContent('');
        setSelectedImages([]);
        fetchPosts();
      }
    } catch (error) {
      console.error('Error:', error);
      alert('发布失败，请重试');
    } finally {
      setPublishing(false);
    }
  };

  const handleLike = async (postId: string) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        alert('请先登录');
        return;
      }

      const { data: existingLike } = await supabase
        .from('post_likes')
        .select('*')
        .eq('post_id', postId)
        .eq('user_id', user.id)
        .maybeSingle();

      if (existingLike) {
        await supabase
          .from('post_likes')
          .delete()
          .eq('post_id', postId)
          .eq('user_id', user.id);
      } else {
        await supabase
          .from('post_likes')
          .insert({
            post_id: postId,
            user_id: user.id,
          });
      }

      fetchPosts();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F0F9FF] flex items-center justify-center">
        <div className="text-lg text-[#0C4A6E]">加载中...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F0F9FF]">
      <div className="bg-[#0369A1] text-white px-4 py-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-center flex-1">社区动态</h1>
        <button
          onClick={onShowRules}
          className="p-2 hover:bg-white/10 rounded-full transition-colors"
          aria-label="查看社区规范"
        >
          <Shield className="w-6 h-6" />
        </button>
      </div>

      <div className="p-4">
        <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <textarea
            value={newPostContent}
            onChange={(e) => setNewPostContent(e.target.value)}
            placeholder="分享你的生活点滴..."
            className="w-full h-24 p-3 text-lg text-[#0C4A6E] placeholder-gray-400 border border-gray-200 rounded-xl resize-none focus:outline-none focus:border-[#0369A1]"
          />
          
          {selectedImages.length > 0 && (
            <div className="flex gap-2 mt-3 overflow-x-auto">
              {selectedImages.map((file, index) => (
                <div key={index} className="relative w-20 h-20 flex-shrink-0">
                  <img
                    src={URL.createObjectURL(file)}
                    alt=""
                    className="w-full h-full object-cover rounded-lg"
                  />
                  <button
                    onClick={() => setSelectedImages(selectedImages.filter((_, i) => i !== index))}
                    className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-sm"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
          
          <div className="flex items-center justify-between mt-3">
            <label className="p-2 text-[#64748B] hover:text-[#0369A1] transition-colors cursor-pointer">
              <ImageIcon className="w-6 h-6" />
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageSelect}
                className="hidden"
              />
            </label>
            <button
              onClick={handlePublish}
              disabled={!newPostContent.trim() || publishing}
              className="flex items-center gap-2 px-4 py-2 bg-[#0369A1] text-white rounded-full font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {publishing ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              发布
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-4 shadow-sm"
            >
              <div className="flex items-start gap-3 mb-3">
                <img
                  src={post.profiles?.avatar_url || 'https://api.dicebear.com/7.x/avataaars/svg?seed=user'}
                  alt={post.profiles?.name || '用户'}
                  className="w-12 h-12 rounded-full bg-gray-100"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-[#0C4A6E]">{post.profiles?.name || '匿名用户'}</h3>
                    <span className="text-sm text-gray-400">
                      {new Date(post.created_at || '').toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-lg text-[#0C4A6E] mb-3 leading-relaxed">{post.content}</p>

              {post.images && post.images.length > 0 && (
                <div className={`grid gap-2 mb-3 ${
                  post.images.length === 1 ? 'grid-cols-1' : 
                  post.images.length <= 4 ? 'grid-cols-2' : 'grid-cols-3'
                }`}>
                  {post.images.map((img, idx) => (
                    <img
                      key={idx}
                      src={img}
                      alt=""
                      className="w-full h-48 object-cover rounded-xl"
                    />
                  ))}
                </div>
              )}

              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <button
                  onClick={() => handleLike(post.id)}
                  className="flex items-center gap-2 px-4 py-2 text-gray-500 hover:text-red-500 transition-colors"
                >
                  <Heart className="w-5 h-5" />
                  <span className="text-base">{post.likes_count || 0}</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-2 text-gray-500 hover:text-[#0369A1] transition-colors">
                  <MessageCircle className="w-5 h-5" />
                  <span className="text-base">{post.comments_count || 0}</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-2 text-gray-500 hover:text-[#0369A1] transition-colors">
                  <Share2 className="w-5 h-5" />
                  <span className="text-base">分享</span>
                </button>
              </div>
            </motion.div>
          ))}

          {posts.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📝</div>
              <p className="text-gray-500 text-lg">暂无动态，快来发布第一条吧！</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
