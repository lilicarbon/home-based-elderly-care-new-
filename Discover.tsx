import React from 'react';
import { useNavigate } from 'react-router-dom';

const services = [
  { id: 'zhucan', name: '助餐', icon: 'fa-utensils', color: '#E85D4C' },
  { id: 'zhujie', name: '助洁', icon: 'fa-broom', color: '#38BDF8' },
  { id: 'zhuyu', name: '助浴', icon: 'fa-bath', color: '#22C55E' },
  { id: 'peizhen', name: '陪诊', icon: 'fa-hospital', color: '#F59E0B' },
  { id: 'peiliao', name: '陪聊', icon: 'fa-comments', color: '#8B5CF6' },
  { id: 'anmo', name: '康复按摩', icon: 'fa-hand-sparkles', color: '#EC4899' },
];

export function ServiceGrid() {
  const navigate = useNavigate();

  return (
    <div className="px-4 py-6">
      <h2 className="text-xl font-semibold text-[#0C4A6E] mb-4">服务分类</h2>
      <div className="grid grid-cols-3 gap-4">
        {services.map((service) => (
          <button
            key={service.id}
            onClick={() => navigate(`/service/${service.id}`)}
            className="flex flex-col items-center justify-center p-5 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 active:scale-95 min-h-[100px]"
            style={{ cursor: 'pointer' }}
          >
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center mb-2"
              style={{ backgroundColor: `${service.color}20` }}
            >
              <i
                className={`fas ${service.icon} text-2xl`}
                style={{ color: service.color }}
              />
            </div>
            <span className="text-base font-medium text-[#0C4A6E]">
              {service.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
