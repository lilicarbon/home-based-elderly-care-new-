import React from 'react';
import { Volume2 } from 'lucide-react';
import { useVoice } from '../contexts/VoiceContext';
import { KnowledgeItem } from '../types';

interface KnowledgeCardProps {
  item: KnowledgeItem;
}

export function KnowledgeCard({ item }: KnowledgeCardProps) {
  const { speak, isSpeaking } = useVoice();

  const handleSpeak = () => {
    speak(`${item.title}。${item.content}`);
  };

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#E0F2FE] hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-[#0C4A6E] leading-relaxed mb-2">
            {item.title}
          </h3>
          <p className="text-base text-[#475569] leading-relaxed line-clamp-3">
            {item.content}
          </p>
        </div>
        <button
          onClick={handleSpeak}
          className="flex-shrink-0 w-11 h-11 rounded-full bg-[#F0F9FF] flex items-center justify-center hover:bg-[#E0F2FE] active:scale-95 transition-all cursor-pointer"
          aria-label="朗读内容"
        >
          <Volume2
            className={`w-5 h-5 ${isSpeaking ? 'text-[#22C55E]' : 'text-[#0369A1]'}`}
          />
        </button>
      </div>
    </div>
  );
}
