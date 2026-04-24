import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, Mail, Lock, User, ArrowLeft } from 'lucide-react';
import { supabase } from '../supabase/client';

export function Auth() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [method, setMethod] = useState<'phone' | 'email'>('phone');
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    phone: '',
    email: '',
    password: '',
    code: '',
    name: '',
    userType: 'elderly' as 'elderly' | 'provider'
  });

  const handleSendCode = async () => {
    if (method === 'phone' && !formData.phone) return;
    if (method === 'email' && !formData.email) return;
    
    setLoading(true);
    // 模拟发送验证码
    setTimeout(() => {
      setLoading(false);
      alert('验证码已发送：123456');
    }, 1000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (mode === 'register') {
        if (method === 'email') {
          const { error } = await supabase.auth.signUp({
            email: formData.email,
            password: formData.password,
            options: {
              data: {
                name: formData.name,
                user_type: formData.userType
              }
            }
          });
          if (error) throw error;
          alert('注册成功！请登录。');
          setMode('login');
        } else {
          // 手机号注册模拟
          alert('手机号注册功能需配置短信服务商，当前使用邮箱注册演示。');
        }
      } else {
        if (method === 'email') {
          const { error } = await supabase.auth.signInWithPassword({
            email: formData.email,
            password: formData.password
          });
          if (error) throw error;
          navigate('/');
        } else {
          // 手机号登录模拟
          alert('手机号登录功能需配置短信服务商，当前使用邮箱登录演示。');
        }
      }
    } catch (error: any) {
      alert(error.message || '操作失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F9FF] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl p-8 w-full max-w-md shadow-xl"
      >
        <div className="flex items-center mb-6">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full">
            <ArrowLeft className="w-6 h-6 text-[#0C4A6E]" />
          </button>
          <h1 className="text-2xl font-bold text-[#0C4A6E] ml-2">
            {mode === 'login' ? '欢迎回来' : '创建账号'}
          </h1>
        </div>

        <div className="flex gap-2 mb-6 bg-gray-100 p-1 rounded-xl">
          <button
            onClick={() => setMethod('phone')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
              method === 'phone' ? 'bg-white text-[#0369A1] shadow-sm' : 'text-gray-500'
            }`}
          >
            手机号
          </button>
          <button
            onClick={() => setMethod('email')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
              method === 'email' ? 'bg-white text-[#0369A1] shadow-sm' : 'text-gray-500'
            }`}
          >
            邮箱
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="昵称"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0369A1]"
                required
              />
            </div>
          )}

          {method === 'phone' ? (
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="tel"
                placeholder="手机号"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0369A1]"
                required
              />
            </div>
          ) : (
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                placeholder="邮箱地址"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0369A1]"
                required
              />
            </div>
          )}

          {method === 'phone' ? (
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="验证码"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0369A1]"
                  required
                />
              </div>
              <button
                type="button"
                onClick={handleSendCode}
                disabled={loading}
                className="px-4 py-3 bg-[#E0F2FE] text-[#0369A1] rounded-xl font-medium whitespace-nowrap disabled:opacity-50"
              >
                获取验证码
              </button>
            </div>
          ) : (
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password"
                placeholder="密码"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0369A1]"
                required={mode === 'register' || method === 'email'}
              />
            </div>
          )}

          {mode === 'register' && (
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, userType: 'elderly' })}
                className={`py-3 rounded-xl border-2 font-medium transition-all ${
                  formData.userType === 'elderly'
                    ? 'border-[#0369A1] bg-[#F0F9FF] text-[#0369A1]'
                    : 'border-gray-200 text-gray-500'
                }`}
              >
                我是老人/家属
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, userType: 'provider' })}
                className={`py-3 rounded-xl border-2 font-medium transition-all ${
                  formData.userType === 'provider'
                    ? 'border-[#0369A1] bg-[#F0F9FF] text-[#0369A1]'
                    : 'border-gray-200 text-gray-500'
                }`}
              >
                我是服务者
              </button>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#0369A1] text-white py-3 rounded-xl font-semibold hover:bg-[#0C4A6E] transition-colors disabled:opacity-50"
          >
            {loading ? '处理中...' : mode === 'login' ? '登录' : '注册'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
            className="text-[#0369A1] hover:underline"
          >
            {mode === 'login' ? '没有账号？立即注册' : '已有账号？去登录'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
