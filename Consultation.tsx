import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Briefcase, ChevronRight, Check } from 'lucide-react';
import { supabase } from '../supabase/client';

interface GuideStep {
  id: string;
  title: string;
  content: string;
  order_index: number;
}

interface OnboardingModalProps {
  onComplete: () => void;
}

export function OnboardingModal({ onComplete }: OnboardingModalProps) {
  const [step, setStep] = useState<'identity' | 'guide'>('identity');
  const [userType, setUserType] = useState<'elderly' | 'provider'>('elderly');
  const [guides, setGuides] = useState<GuideStep[]>([]);
  const [currentGuideIndex, setCurrentGuideIndex] = useState(0);

  useEffect(() => {
    if (step === 'guide') {
      fetchGuides();
    }
  }, [step]);

  async function fetchGuides() {
    const { data } = await supabase
      .from('user_guides')
      .select('*')
      .eq('user_type', userType)
      .order('order_index', { ascending: true });
    
    if (data) {
      setGuides(data);
    }
  }

  const handleIdentitySelect = (type: 'elderly' | 'provider') => {
    setUserType(type);
    setStep('guide');
  };

  const handleNextGuide = () => {
    if (currentGuideIndex < guides.length - 1) {
      setCurrentGuideIndex(prev => prev + 1);
    } else {
      localStorage.setItem('hasSeenOnboarding', 'true');
      onComplete();
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl"
        >
          {step === 'identity' ? (
            <div className="text-center">
              <h2 className="text-2xl font-bold text-[#0C4A6E] mb-2">欢迎使用老有意思</h2>
              <p className="text-[#64748B] mb-8">请选择您的身份以开始体验</p>
              
              <div className="space-y-4">
                <button
                  onClick={() => handleIdentitySelect('elderly')}
                  className="w-full flex items-center gap-4 p-4 border-2 border-[#E0F2FE] rounded-2xl hover:border-[#0369A1] hover:bg-[#F0F9FF] transition-all group"
                >
                  <div className="w-12 h-12 bg-[#E0F2FE] rounded-full flex items-center justify-center group-hover:bg-[#0369A1] transition-colors">
                    <User className="w-6 h-6 text-[#0369A1] group-hover:text-white" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-[#0C4A6E]">我是老人/家属</h3>
                    <p className="text-sm text-[#64748B]">寻找服务、获取知识、结交朋友</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 ml-auto" />
                </button>

                <button
                  onClick={() => handleIdentitySelect('provider')}
                  className="w-full flex items-center gap-4 p-4 border-2 border-[#E0F2FE] rounded-2xl hover:border-[#0369A1] hover:bg-[#F0F9FF] transition-all group"
                >
                  <div className="w-12 h-12 bg-[#E0F2FE] rounded-full flex items-center justify-center group-hover:bg-[#0369A1] transition-colors">
                    <Briefcase className="w-6 h-6 text-[#0369A1] group-hover:text-white" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-[#0C4A6E]">我是服务者</h3>
                    <p className="text-sm text-[#64748B]">接单赚钱、展示技能、积累口碑</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 ml-auto" />
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <div className="w-16 h-16 bg-[#DCFCE7] rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-[#166534]" />
              </div>
              <h2 className="text-xl font-bold text-[#0C4A6E] mb-2">
                {guides[currentGuideIndex]?.title}
              </h2>
              <p className="text-[#64748B] mb-8 leading-relaxed">
                {guides[currentGuideIndex]?.content}
              </p>

              <div className="flex justify-center gap-2 mb-6">
                {guides.map((_, idx) => (
                  <div
                    key={idx}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      idx === currentGuideIndex ? 'bg-[#0369A1]' : 'bg-gray-200'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={handleNextGuide}
                className="w-full bg-[#0369A1] text-white py-3 rounded-xl font-semibold hover:bg-[#0C4A6E] transition-colors"
              >
                {currentGuideIndex < guides.length - 1 ? '下一步' : '开始使用'}
              </button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
