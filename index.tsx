import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Compass, Users, ClipboardList, User, MessageCircle } from 'lucide-react';

const navItems = [
  { path: '/', label: '首页', icon: Home },
  { path: '/discover', label: '发现', icon: Compass },
  { path: '/ai-chat', label: 'AI伙伴', icon: MessageCircle },
  { path: '/community', label: '社区', icon: Users },
  { path: '/orders', label: '订单', icon: ClipboardList },
  { path: '/profile', label: '我的', icon: User },
];

export function BottomNav() {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-2 z-50 pb-safe">
      <div className="flex justify-around items-center max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center min-w-[44px] min-h-[44px] px-1 py-1 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'text-[#0369A1] bg-[#F0F9FF]'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Icon className="w-6 h-6 mb-0.5" />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
