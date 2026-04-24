import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Shield, Phone, MapPin, ChevronRight, Settings, HelpCircle, Upload, LogOut } from 'lucide-react';
import { supabase } from '../supabase/client';
import { uploadAvatar } from '../utils/upload';
import type { Database } from '../supabase/types';

type Profile = Database['public']['Tables']['profiles']['Row'];

export function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  async function fetchProfile() {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        // 匿名用户，使用默认数据
        setProfile({
          id: 'anonymous',
          name: '游客',
          phone: null,
          address: null,
          avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user1',
          is_verified: false,
          user_type: 'elderly',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        });
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .maybeSingle();

      if (error) {
        console.error('Error fetching profile:', error);
      } else if (data) {
        setProfile(data);
      } else {
        // 创建新用户资料
        const { data: newProfile, error: insertError } = await supabase
          .from('profiles')
          .insert({
            id: user.id,
            name: user.user_metadata?.name || '用户',
            avatar_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.id}`,
          })
          .select()
          .single();

        if (insertError) {
          console.error('Error creating profile:', insertError);
        } else {
          setProfile(newProfile);
        }
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  }

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !profile) return;

    setUploading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        alert('请先登录');
        return;
      }

      const avatarUrl = await uploadAvatar(file, user.id);
      if (avatarUrl) {
        const { error } = await supabase
          .from('profiles')
          .update({ avatar_url: avatarUrl })
          .eq('id', profile.id);

        if (error) {
          console.error('Error updating profile:', error);
        } else {
          setProfile({ ...profile, avatar_url: avatarUrl });
        }
      }
    } catch (error) {
      console.error('Upload error:', error);
    } finally {
      setUploading(false);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F0F9FF] flex items-center justify-center">
        <div className="text-lg text-[#0C4A6E]">加载中...</div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-[#F0F9FF] flex items-center justify-center">
        <div className="text-lg text-[#0C4A6E]">加载失败</div>
      </div>
    );
  }

  const menuItems = [
    {
      icon: Shield,
      label: '实名认证',
      value: profile.is_verified ? '已认证' : '未认证',
      color: '#22C55E',
      action: () => {
        if (!profile.is_verified) alert('实名认证功能需要登录后使用');
      }
    },
    {
      icon: Phone,
      label: '紧急联系人',
      value: '2位',
      color: '#0369A1',
      action: () => alert('紧急联系人管理功能开发中')
    },
    {
      icon: MapPin,
      label: '我的地址',
      value: '1个',
      color: '#0369A1',
      action: () => alert('地址管理功能开发中')
    },
    {
      icon: Settings,
      label: '设置',
      value: '',
      color: '#64748B',
      action: () => alert('系统设置功能开发中')
    },
    {
      icon: HelpCircle,
      label: '帮助与反馈',
      value: '',
      color: '#64748B',
      action: () => alert('帮助中心页面跳转中...')
    }
  ];

  return (
    <div className="min-h-screen bg-[#F0F9FF] p-4">
      <div className="bg-white rounded-2xl p-6 mb-4 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="relative w-20 h-20 rounded-full bg-[#E0F2FE] flex items-center justify-center overflow-hidden cursor-pointer group">
            <img src={profile.avatar_url || 'https://api.dicebear.com/7.x/avataaars/svg?seed=user1'} alt="头像" className="w-full h-full object-cover" />
            {uploading ? (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : (
              <label className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                <Upload className="w-6 h-6 text-white" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  className="hidden"
                  disabled={uploading}
                />
              </label>
            )}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-semibold text-[#0C4A6E] mb-1">{profile.name}</h1>
            <p className="text-lg text-[#64748B]">{profile.phone || '未绑定手机号'}</p>
            <div className="flex items-center gap-2 mt-2">
              {profile.is_verified && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#DCFCE7] text-[#166534] rounded-full text-base">
                  <Shield className="w-4 h-4" />
                  已实名
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2 text-lg text-[#64748B]">
            <MapPin className="w-5 h-5" />
            <span>{profile.address || '未设置地址'}</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {menuItems.map((item, index) => (
          <button
            key={item.label}
            onClick={item.action}
            className="w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors"
            style={{ borderBottom: index < menuItems.length - 1 ? '1px solid #F1F5F9' : 'none' }}
          >
            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${item.color}15` }}
              >
                <item.icon className="w-6 h-6" style={{ color: item.color }} />
              </div>
              <span className="text-xl text-[#0C4A6E] font-medium">{item.label}</span>
            </div>
            <div className="flex items-center gap-2">
              {item.value && (
                <span className="text-lg text-[#64748B]">{item.value}</span>
              )}
              <ChevronRight className="w-6 h-6 text-[#94A3B8]" />
            </div>
          </button>
        ))}
        
        <button
          onClick={handleSignOut}
          className="w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors text-red-500"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-red-50">
              <LogOut className="w-6 h-6 text-red-500" />
            </div>
            <span className="text-xl font-medium">退出登录</span>
          </div>
          <ChevronRight className="w-6 h-6 text-[#94A3B8]" />
        </button>
      </div>

      <div className="mt-6 text-center">
        <p className="text-base text-[#94A3B8]">客服热线：400-888-9999</p>
        <p className="text-base text-[#94A3B8] mt-1">服务时间：8:00-20:00</p>
      </div>
    </div>
  );
}
