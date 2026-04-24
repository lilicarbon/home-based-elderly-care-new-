import React, { useState, useEffect } from 'react';
import { supabase } from '../supabase/client';
import { WeatherCard } from '../components/WeatherCard';
import { ServiceGrid } from '../components/ServiceGrid';
import { AIPublishBox } from '../components/AIPublishBox';
import { KnowledgeCard } from '../components/KnowledgeCard';
import { NewsCard } from '../components/NewsCard';
import type { Database } from '../supabase/types';

type DailyKnowledge = Database['public']['Tables']['daily_knowledge']['Row'];
type News = Database['public']['Tables']['news']['Row'];

const mockWeather = {
  temperature: 22,
  condition: '多云',
  tip: '今天天气舒适，适合外出散步哦'
};

export function Home() {
  const [knowledgeList, setKnowledgeList] = useState<DailyKnowledge[]>([]);
  const [newsList, setNewsList] = useState<News[]>([]);
  const [activeTab, setActiveTab] = useState<'knowledge' | 'news'>('knowledge');

  useEffect(() => {
    fetchContent();
  }, []);

  async function fetchContent() {
    // 获取每日知识
    const { data: knowledgeData } = await supabase
      .from('daily_knowledge')
      .select('*')
      .order('published_date', { ascending: false })
      .limit(5);

    if (knowledgeData) {
      setKnowledgeList(knowledgeData);
    }

    // 获取新闻
    const { data: newsData } = await supabase
      .from('news')
      .select('*')
      .order('published_at', { ascending: false })
      .limit(5);

    if (newsData) {
      setNewsList(newsData);
    }
  }

  return (
    <div className="min-h-screen bg-[#F0F9FF]">
      <div className="px-4 py-6 space-y-6">
        <WeatherCard weather={mockWeather} />

        <ServiceGrid />

        <AIPublishBox />

        <div className="space-y-4">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('knowledge')}
              className={`px-4 py-2 rounded-full font-medium transition-colors ${
                activeTab === 'knowledge'
                  ? 'bg-[#0369A1] text-white'
                  : 'bg-white text-[#0C4A6E]'
              }`}
            >
              每日知识
            </button>
            <button
              onClick={() => setActiveTab('news')}
              className={`px-4 py-2 rounded-full font-medium transition-colors ${
                activeTab === 'news'
                  ? 'bg-[#0369A1] text-white'
                  : 'bg-white text-[#0C4A6E]'
              }`}
            >
              新闻资讯
            </button>
          </div>

          {activeTab === 'knowledge' ? (
            <div className="space-y-4">
              {knowledgeList.length > 0 ? (
                knowledgeList.map((item) => (
                  <KnowledgeCard key={item.id} item={{
                    id: item.id,
                    title: item.title,
                    content: item.content,
                    category: item.category || ''
                  }} />
                ))
              ) : (
                <div className="text-center py-8 text-[#64748B]">暂无知识内容</div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {newsList.length > 0 ? (
                newsList.map((news) => (
                  <NewsCard key={news.id} news={news} />
                ))
              ) : (
                <div className="text-center py-8 text-[#64748B]">暂无新闻内容</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
