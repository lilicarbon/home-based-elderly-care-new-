import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, Send, Calendar, User } from 'lucide-react';
import { supabase } from '../supabase/client';

export function Consultation() {
  const navigate = useNavigate();
  const [topic, setTopic] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!topic || !content) return;
    setLoading(true);

    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase.from('consultations').insert({
        user_id: user.id,
        topic,
        content,
        status: 'pending'
      });
      alert('咨询已提交，顾问将尽快联系您！');
      navigate('/smart-care');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#F0F9FF]">
      <div className="bg-[#0369A1] text-white px-4 py-4 flex items-center">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-white/10 rounded-full">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-semibold ml-2">银发顾问咨询</h1>
      </div>

      <div className="p-4 space-y-4">
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <label className="block text-lg font-medium text-[#0C4A6E] mb-2">咨询主题</label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="例如：长期护理保险申请流程"
            className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0369A1]"
          />
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <label className="block text-lg font-medium text-[#0C4A6E] mb-2">详细描述</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={6}
            placeholder="请详细描述您的情况或疑问..."
            className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0369A1] resize-none"
          />
        </div>

        <div className="bg-[#E0F2FE] rounded-2xl p-4 flex items-start gap-3">
          <Calendar className="w-5 h-5 text-[#0369A1] mt-1" />
          <div>
            <h4 className="font-medium text-[#0C4A6E]">服务说明</h4>
            <p className="text-sm text-[#64748B] mt-1">
              我们的专业顾问将在 24 小时内通过平台消息或电话与您联系。如需紧急帮助，请直接拨打 400-888-9999。
            </p>
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading || !topic || !content}
          className="w-full bg-[#0369A1] text-white py-4 rounded-xl font-semibold hover:bg-[#0C4A6E] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading ? '提交中...' : (
            <>
              <Send className="w-5 h-5" />
              提交咨询
            </>
          )}
        </button>
      </div>
    </div>
  );
}
