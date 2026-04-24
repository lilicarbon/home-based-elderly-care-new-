import React from 'react';
import { useVoice } from '../contexts/VoiceContext';
import type { WeatherInfo } from '../types';

interface WeatherCardProps {
  weather: WeatherInfo;
}

export function WeatherCard({ weather }: WeatherCardProps) {
  const { speak, isSpeaking } = useVoice();

  const handleVoicePlay = () => {
    const text = `欢迎回来，今日天气${weather.condition}，温度${weather.temperature}度。${weather.tip}。推荐服务有助餐、陪诊、助洁等。`;
    speak(text);
  };

  return (
    <div className="bg-gradient-to-r from-[#0369A1] to-[#38BDF8] rounded-2xl p-5 text-white shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-5xl">
            <i className="fas fa-cloud-sun"></i>
          </div>
          <div>
            <div className="text-3xl font-bold">{weather.temperature}°C</div>
            <div className="text-lg opacity-90">{weather.condition}</div>
          </div>
        </div>
        <button
          onClick={handleVoicePlay}
          className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
            isSpeaking
              ? 'bg-white/30 animate-pulse'
              : 'bg-white/20 hover:bg-white/30'
          }`}
          aria-label="语音播报"
        >
          <i className={`fas ${isSpeaking ? 'fa-volume-up' : 'fa-volume-high'} text-xl`}></i>
        </button>
      </div>
      <div className="mt-4 pt-4 border-t border-white/20">
        <p className="text-lg leading-relaxed">
          <i className="fas fa-heart text-[#22C55E] mr-2"></i>
          {weather.tip}
        </p>
      </div>
    </div>
  );
}
