import React, { useState } from 'react';
import { Volume2, Pause, Play, ExternalLink, Video } from 'lucide-react';
import type { Database } from '../supabase/types';

type News = Database['public']['Tables']['news']['Row'];

interface NewsCardProps {
  news: News;
}

export function NewsCard({ news }: NewsCardProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  let utterance: SpeechSynthesisUtterance | null = null;

  const handleSpeak = () => {
    if (!('speechSynthesis' in window)) {
      alert('您的浏览器不支持语音朗读');
      return;
    }

    if (isSpeaking && !isPaused) {
      window.speechSynthesis.pause();
      setIsPaused(true);
      return;
    }

    if (isSpeaking && isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
      return;
    }

    window.speechSynthesis.cancel();
    const text = `${news.title}。${news.content}。来源：${news.source || '未知'}。`;
    utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = 0.8;
    utterance.onstart = () => {
      setIsSpeaking(true);
      setIsPaused(false);
    };
    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };
    window.speechSynthesis.speak(utterance);
  };

  const handleStop = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
  };

  const handleSourceClick = () => {
    if (news.source_url) {
      window.open(news.source_url, '_blank');
    }
  };

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      {news.image_url && (
        <div className="relative w-full h-40 mb-3 rounded-xl overflow-hidden bg-gray-100">
          {news.category === '趣味视频' && news.source_url ? (
            <video
              src={news.source_url}
              controls
              className="w-full h-full object-cover"
              poster={news.image_url}
            >
              您的浏览器不支持视频播放
            </video>
          ) : (
            <img
              src={news.image_url}
              alt={news.title}
              className="w-full h-full object-cover"
            />
          )}
          {news.category === '趣味视频' && !news.source_url && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
              <Video className="w-10 h-10 text-white" />
            </div>
          )}
        </div>
      )}

      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className={`px-2 py-1 text-xs rounded-md ${
            news.category === '趣味视频' ? 'bg-purple-100 text-purple-600' : 'bg-[#E0F2FE] text-[#0369A1]'
          }`}>
            {news.category}
          </span>
          {news.source && (
            <span className="text-xs text-gray-500">{news.source}</span>
          )}
        </div>
        <div className="flex items-center gap-1">
          {isSpeaking ? (
            <>
              <button
                onClick={handleSpeak}
                className="p-2 bg-[#0369A1] text-white rounded-full hover:bg-[#0C4A6E] transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label={isPaused ? '继续朗读' : '暂停朗读'}
              >
                {isPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
              </button>
              <button
                onClick={handleStop}
                className="p-2 bg-gray-200 text-gray-600 rounded-full hover:bg-gray-300 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="停止朗读"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </>
          ) : (
            <button
              onClick={handleSpeak}
              className="p-2 bg-[#F0F9FF] text-[#0369A1] rounded-full hover:bg-[#E0F2FE] transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="朗读新闻"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      <h3 className="text-lg font-semibold text-[#0C4A6E] mb-2">{news.title}</h3>
      <p className="text-base text-[#64748B] line-clamp-3 mb-3">{news.content}</p>

      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <span className="text-xs text-gray-400">
          {new Date(news.published_at || '').toLocaleDateString()}
        </span>
        {news.source_url && news.category !== '趣味视频' && (
          <button
            onClick={handleSourceClick}
            className="flex items-center gap-1 text-[#0369A1] text-sm hover:underline"
          >
            查看详情
            <ExternalLink className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
