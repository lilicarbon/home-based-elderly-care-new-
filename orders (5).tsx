import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Send, ArrowLeft, Bot, User as UserIcon, Volume2, Trash2 } from 'lucide-react';
import { supabase } from '../supabase/client';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  created_at: string;
}

export function AIChat() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchHistory();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  async function fetchHistory() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data } = await supabase
      .from('ai_chats')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: true });
    
    if (data) {
      setMessages(data);
    } else {
      // 默认欢迎语
      setMessages([{
        id: 'welcome',
        role: 'assistant',
        content: '您好！我是您的智能养老助手“小玄”。我可以陪您聊天、解答健康疑问，或者帮您查询服务信息。请问有什么可以帮您的吗？',
        created_at: new Date().toISOString()
      }]);
    }
  }

  const handleSend = async () => {
    if (!input.trim()) return;

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      alert('请先登录');
      navigate('/auth');
      return;
    }

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      created_at: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    // 保存到数据库
    await supabase.from('ai_chats').insert({
      user_id: user.id,
      role: 'user',
      content: input
    });

    // 模拟 AI 回复
    setTimeout(async () => {
      const aiResponse = generateAIResponse(input);
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: aiResponse,
        created_at: new Date().toISOString()
      };
      
      setMessages(prev => [...prev, aiMsg]);
      setLoading(false);

      await supabase.from('ai_chats').insert({
        user_id: user.id,
        role: 'assistant',
        content: aiResponse
      });
    }, 1000);
  };

  const generateAIResponse = (text: string): string => {
    const lowerText = text.toLowerCase();
    if (lowerText.includes('你好') || lowerText.includes('hello')) {
      return '您好呀！今天天气不错，您心情怎么样？';
    }
    if (lowerText.includes('健康') || lowerText.includes('血压') || lowerText.includes('血糖')) {
      return '保持健康很重要哦。建议您定期测量血压，饮食清淡，适当运动。如果有不适，请及时联系社区医生。';
    }
    if (lowerText.includes('服务') || lowerText.includes('保洁') || lowerText.includes('做饭')) {
      return '您可以在首页点击“发布需求”，描述您需要的服务内容，附近的认证服务者会很快接单的。';
    }
    if (lowerText.includes('孤独') || lowerText.includes('无聊')) {
      return '别担心，您可以去“发现”页看看有没有兴趣相投的搭子，或者去“社区”和大家聊聊天。我一直在这里陪着您呢。';
    }
    return '我听到了。这是一个很有趣的话题，您能再多跟我说说吗？';
  };

  const handleSpeak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'zh-CN';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleClear = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase.from('ai_chats').delete().eq('user_id', user.id);
      setMessages([]);
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F9FF] flex flex-col">
      <div className="bg-[#0369A1] text-white px-4 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-white/10 rounded-full">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2">
            <Bot className="w-6 h-6" />
            <h1 className="text-lg font-semibold">AI 伙伴 - 小玄</h1>
          </div>
        </div>
        <button onClick={handleClear} className="p-2 hover:bg-white/10 rounded-full">
          <Trash2 className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[80%] rounded-2xl p-4 ${
              msg.role === 'user' 
                ? 'bg-[#0369A1] text-white rounded-br-none' 
                : 'bg-white text-[#0C4A6E] rounded-bl-none shadow-sm'
            }`}>
              <div className="flex items-start gap-2">
                {msg.role === 'assistant' && (
                  <Bot className="w-5 h-5 mt-1 flex-shrink-0 text-[#0369A1]" />
                )}
                <div className="flex-1">
                  <p className="text-base leading-relaxed">{msg.content}</p>
                  {msg.role === 'assistant' && (
                    <button
                      onClick={() => handleSpeak(msg.content)}
                      className="mt-2 p-1.5 bg-[#F0F9FF] rounded-full text-[#0369A1] hover:bg-[#E0F2FE]"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
                {msg.role === 'user' && (
                  <UserIcon className="w-5 h-5 mt-1 flex-shrink-0 text-white/80" />
                )}
              </div>
            </div>
          </motion.div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white rounded-2xl rounded-bl-none p-4 shadow-sm">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-white border-t border-gray-100">
        <div className="flex gap-2 max-w-4xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="和小玄聊聊天..."
            className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0369A1]"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className="p-3 bg-[#0369A1] text-white rounded-xl hover:bg-[#0C4A6E] disabled:opacity-50 transition-colors"
          >
            <Send className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
