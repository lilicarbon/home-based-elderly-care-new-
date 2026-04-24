import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Clock, MapPin, User, Phone } from 'lucide-react';
import type { Order } from '../types';

type OrderStatus = 'all' | 'pending' | 'in_progress' | 'completed';

const mockOrders: Order[] = [
  {
    id: '1',
    title: '厨房深度清洁',
    serviceType: '助洁',
    status: 'in_progress',
    provider: {
      id: 'p1',
      name: '李阿姨',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=li',
      rating: 4.8,
      reviewCount: 56,
      distance: '1.2km',
      tags: ['手脚麻利', '自带工具'],
      isFullTime: true,
      certifications: ['健康证', '养老护理员证']
    },
    createdAt: '2026-04-14',
    scheduledAt: '2026-04-15 09:00',
    address: '玄武区丹凤街88号',
    budget: '150-200元',
    requirements: '重点清洁油烟机及台面'
  },
  {
    id: '2',
    title: '陪诊服务',
    serviceType: '陪诊',
    status: 'pending',
    createdAt: '2026-04-14',
    scheduledAt: '2026-04-16 08:00',
    address: '南京市鼓楼医院',
    budget: '100-150元',
    requirements: '陪同就诊，帮忙排队取药'
  },
  {
    id: '3',
    title: '康复按摩',
    serviceType: '康复按摩',
    status: 'completed',
    provider: {
      id: 'p2',
      name: '王师傅',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wang',
      rating: 4.9,
      reviewCount: 128,
      distance: '2.1km',
      tags: ['专业手法', '耐心细致'],
      isFullTime: true,
      certifications: ['健康证', '按摩师证']
    },
    createdAt: '2026-04-10',
    scheduledAt: '2026-04-12 14:00',
    address: '玄武区锁金村小区',
    budget: '120元',
    requirements: '肩颈按摩，时长1小时'
  }
];

const statusLabels: Record<string, string> = {
  pending: '待接单',
  accepted: '已接单',
  in_progress: '服务中',
  completed: '已完成',
  cancelled: '已取消'
};

const statusColors: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-700',
  accepted: 'bg-blue-100 text-blue-700',
  in_progress: 'bg-green-100 text-green-700',
  completed: 'bg-gray-100 text-gray-600',
  cancelled: 'bg-red-100 text-red-700'
};

export function Orders() {
  const [activeTab, setActiveTab] = useState<OrderStatus>('all');

  const filteredOrders = mockOrders.filter(order => 
    activeTab === 'all' ? true : order.status === activeTab
  );

  const tabs: { key: OrderStatus; label: string }[] = [
    { key: 'all', label: '全部' },
    { key: 'pending', label: '待接单' },
    { key: 'in_progress', label: '服务中' },
    { key: 'completed', label: '已完成' }
  ];

  return (
    <div className="min-h-screen bg-[#F0F9FF] p-4">
      <h1 className="text-2xl font-bold text-[#0C4A6E] mb-6">我的订单</h1>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded-full text-base font-medium whitespace-nowrap transition-colors min-w-[44px] min-h-[44px] ${
              activeTab === tab.key
                ? 'bg-[#0369A1] text-white'
                : 'bg-white text-[#0C4A6E] hover:bg-[#E0F2FE]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredOrders.map((order, index) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-2xl p-4 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <span className="inline-block px-2 py-1 bg-[#E0F2FE] text-[#0369A1] text-sm rounded-md mb-2">
                  {order.serviceType}
                </span>
                <h3 className="text-lg font-semibold text-[#0C4A6E]">{order.title}</h3>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[order.status]}`}>
                {statusLabels[order.status]}
              </span>
            </div>

            {order.provider && (
              <div className="flex items-center gap-3 mb-3 p-3 bg-[#F0F9FF] rounded-xl">
                <img
                  src={order.provider.avatar}
                  alt={order.provider.name}
                  className="w-12 h-12 rounded-full"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-[#0C4A6E]">{order.provider.name}</span>
                    {order.provider.isFullTime && (
                      <span className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">V</span>
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-amber-500 text-sm">
                    <span>★</span>
                    <span>{order.provider.rating}</span>
                    <span className="text-gray-400">({order.provider.reviewCount}条评价)</span>
                  </div>
                </div>
                <button className="p-2 text-[#22C55E] hover:bg-green-50 rounded-full min-w-[44px] min-h-[44px]">
                  <Phone className="w-5 h-5" />
                </button>
              </div>
            )}

            <div className="space-y-2 text-base text-gray-600 mb-3">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#38BDF8]" />
                <span>{order.scheduledAt}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#38BDF8]" />
                <span>{order.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#0369A1] font-medium">预算：{order.budget}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <span className="text-sm text-gray-400">下单时间：{order.createdAt}</span>
              <button className="flex items-center gap-1 text-[#0369A1] font-medium min-w-[44px] min-h-[44px]">
                查看详情
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredOrders.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📋</div>
          <p className="text-gray-500 text-lg">暂无{activeTab === 'all' ? '' : statusLabels[activeTab]}订单</p>
        </div>
      )}
    </div>
  );
}
