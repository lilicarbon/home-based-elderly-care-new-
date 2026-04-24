import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Shield } from 'lucide-react';
import { supabase } from '../supabase/client';

interface Rule {
  id: string;
  title: string;
  content: string;
}

interface CommunityRulesModalProps {
  onClose: () => void;
}

export function CommunityRulesModal({ onClose }: CommunityRulesModalProps) {
  const [rules, setRules] = useState<Rule[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRules();
  }, []);

  async function fetchRules() {
    try {
      const { data } = await supabase
        .from('community_rules')
        .select('*')
        .order('order_index', { ascending: true });
      
      if (data) {
        setRules(data);
      }
    } catch (error) {
      console.error('Error fetching rules:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white rounded-3xl p-6 max-w-md w-full max-h-[80vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-[#0369A1]" />
              <h2 className="text-xl font-bold text-[#0C4A6E]">社区文明规范</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-[#64748B] hover:text-[#0C4A6E]"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="overflow-y-auto max-h-[60vh] space-y-4">
            {loading ? (
              <div className="text-center py-8 text-[#64748B]">加载中...</div>
            ) : (
              rules.map((rule, index) => (
                <div key={rule.id} className="bg-[#F0F9FF] rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-8 h-8 bg-[#0369A1] text-white rounded-full flex items-center justify-center font-bold">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="font-semibold text-[#0C4A6E] mb-1">{rule.title}</h3>
                      <p className="text-[#64748B] text-sm">{rule.content}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <button
            onClick={onClose}
            className="w-full mt-4 bg-[#0369A1] text-white py-3 rounded-xl font-semibold hover:bg-[#0C4A6E] transition-colors"
          >
            我已知晓
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
