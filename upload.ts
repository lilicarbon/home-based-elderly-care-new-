import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mic, Loader2, Check, Clock, MapPin, DollarSign, ChevronLeft, Tag } from 'lucide-react';

interface OrderPreview {
  title: string;
  serviceType: string;
  requirements: string;
  tags: string[];
  time: string;
  address: string;
  budget: string;
}

const aiTagSuggestions: Record<string, string[]> = {
  '助洁': ['手脚麻利', '自带工具', '细致认真', '经验丰富'],
  '助餐': ['做饭好吃', '营养搭配', '准时送达', '口味清淡'],
  '陪诊': ['耐心细致', '熟悉医院', '帮忙排队', '专业陪同'],
  '康复按摩': ['手法专业', '力度适中', '有证书', '经验丰富'],
  '陪聊': ['善于倾听', '性格开朗', '有耐心', '知识丰富'],
  '助浴': ['细心周到', '动作轻柔', '有经验', '尊重隐私']
};

export function PublishOrder() {
  const navigate = useNavigate();
  const [isListening, setIsListening] = useState(false);
  const [aiProcessing, setAiProcessing] = useState(false);
  const [inputText, setInputText] = useState('');
  const [preview, setPreview] = useState<OrderPreview | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert('您的浏览器不支持语音输入');
      return;
    }

    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.lang = 'zh-CN';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInputText(transcript);
      simulateAIProcess(transcript);
    };

    recognition.start();
  };

  const simulateAIProcess = (text: string) => {
    setAiProcessing(true);
    setTimeout(() => {
      const serviceType = '助洁';
      const mockPreview: OrderPreview = {
        title: '【助洁】深度厨房清洁',
        serviceType,
        requirements: '时间周日全天均可，重点清洁油烟机及台面，需要自带专业清洁剂',
        tags: ['手脚麻利', '自带工具'],
        time: '2026-04-20 全天',
        address: '玄武区丹凤街88号',
        budget: '150-200元'
      };
      setPreview(mockPreview);
      setSelectedTags(mockPreview.tags);
      setAiProcessing(false);
    }, 1500);
  };

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handlePublish = () => {
    setShowSuccess(true);
    setTimeout(() => {
      navigate('/orders');
    }, 2000);
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-[#F0F9FF] flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-3xl p-8 text-center shadow-lg"
        >
          <div className="w-20 h-20 bg-[#22C55E] rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-[#0C4A6E] mb-2">发布成功！</h2>
          <p className="text-lg text-[#64748B]">订单已进入玄武区服务者接单池</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F0F9FF]">
      <div className="bg-[#0369A1] text-white px-4 py-4 flex items-center">
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-white/10 rounded-full transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-semibold ml-2">发布需求</h1>
      </div>

      <div className="p-4 space-y-4">
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-[#0C4A6E] mb-4">语音描述您的需求</h2>
          
          <div
            onClick={handleVoiceInput}
            className="relative bg-gradient-to-r from-[#F0F9FF] to-[#E0F2FE] rounded-xl p-6 cursor-pointer transition-all duration-200 hover:shadow-md min-h-[140px] flex flex-col items-center justify-center border-2 border-dashed border-[#38BDF8]"
          >
            {aiProcessing ? (
              <div className="flex flex-col items-center">
                <Loader2 className="w-8 h-8 text-[#0369A1] animate-spin mb-2" />
                <span className="text-[#0C4A6E] text-lg">AI正在理解您的需求...</span>
              </div>
            ) : isListening ? (
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center animate-pulse mb-2">
                  <Mic className="w-8 h-8 text-white" />
                </div>
                <span className="text-red-500 text-lg font-medium">正在聆听...</span>
              </div>
            ) : inputText ? (
              <div className="text-center w-full">
                <p className="text-[#0C4A6E] text-lg mb-2">{inputText}</p>
                <span className="text-[#0369A1] text-sm">点击重新输入</span>
              </div>
            ) : (
              <>
                <Mic className="w-12 h-12 text-[#0369A1] mb-3" />
                <p className="text-[#0C4A6E] text-lg font-medium text-center">
                  点击开始语音输入
                </p>
                <p className="text-[#64748B] text-sm mt-2">例如："礼拜天找个阿姨来家里把厨房油烟机搞一下"</p>
              </>
            )}
          </div>
        </div>

        {preview && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="px-3 py-1 bg-[#E0F2FE] text-[#0369A1] rounded-full text-sm font-medium">
                AI生成预览
              </span>
            </div>

            <h3 className="text-xl font-bold text-[#0C4A6E] mb-4">{preview.title}</h3>

            <div className="space-y-3 mb-4">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#38BDF8] mt-0.5" />
                <span className="text-[#0C4A6E] text-lg">{preview.time}</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#38BDF8] mt-0.5" />
                <span className="text-[#0C4A6E] text-lg">{preview.address}</span>
              </div>
              <div className="flex items-start gap-3">
                <DollarSign className="w-5 h-5 text-[#38BDF8] mt-0.5" />
                <span className="text-[#0C4A6E] text-lg">{preview.budget}</span>
              </div>
            </div>

            <div className="bg-[#F0F9FF] rounded-xl p-4 mb-4">
              <p className="text-[#0C4A6E] text-lg">{preview.requirements}</p>
            </div>

            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Tag className="w-5 h-5 text-[#0369A1]" />
                <span className="text-lg font-medium text-[#0C4A6E]">AI推荐标签（可调整）</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {(aiTagSuggestions[preview.serviceType] || []).map((tag) => (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={`px-3 py-2 rounded-full text-base transition-all ${
                      selectedTags.includes(tag)
                        ? 'bg-[#0369A1] text-white'
                        : 'bg-[#38BDF8]/20 text-[#0369A1] hover:bg-[#38BDF8]/30'
                    }`}
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handlePublish}
              className="w-full bg-[#22C55E] text-white py-4 rounded-xl font-semibold text-lg transition-all duration-200 hover:bg-[#16A34A] active:scale-95"
            >
              确认发布订单
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
