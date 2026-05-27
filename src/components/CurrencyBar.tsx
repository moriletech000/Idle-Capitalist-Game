import React from 'react';
import { useGameStore } from '../store/gameStore';
import { formatCurrency, formatPerSecond } from '../utils/formatNumber';
import { motion } from 'framer-motion';
import { BarChart3, Star, Settings } from 'lucide-react';

export const CurrencyBar: React.FC = () => {
  const cash = useGameStore(state => state.cash);
  const prestigePoints = useGameStore(state => state.prestigePoints);
  const earningsPerSecond = useGameStore(state => state.earningsPerSecond);
  const setShowPrestigeModal = useGameStore(state => state.setShowPrestigeModal);
  const setShowStatsModal = useGameStore(state => state.setShowStatsModal);
  const setShowSettingsModal = useGameStore(state => state.setShowSettingsModal);
  
  return (
    <motion.div
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-primary-900 via-primary-800 to-primary-900 shadow-lg border-b-2 border-primary-400"
    >
      <div className="container mx-auto px-2 lg:px-4 py-2 lg:py-3">
        <div className="flex items-center justify-between flex-wrap gap-2 lg:gap-4">
          {/* Left: Cash */}
          <div className="flex items-center gap-2 lg:gap-6">
            <div className="flex flex-col">
              <span className="text-[10px] lg:text-xs text-primary-200 uppercase tracking-wide">Cash</span>
              <span className="text-lg lg:text-2xl font-bold text-white">
                {formatCurrency(cash)}
              </span>
              <span className="text-[10px] lg:text-xs text-green-300">
                {formatPerSecond(earningsPerSecond)}
              </span>
            </div>
            
            {prestigePoints > 0 && (
              <div className="flex flex-col">
                <span className="text-[10px] lg:text-xs text-primary-200 uppercase tracking-wide">Prestige</span>
                <span className="text-base lg:text-xl font-bold text-yellow-300 flex items-center gap-1">
                  <Star size={16} className="lg:w-5 lg:h-5" fill="currentColor" /> {prestigePoints}
                </span>
              </div>
            )}
          </div>
          
          {/* Right: Actions */}
          <div className="flex items-center gap-1 lg:gap-2">
            <button
              onClick={() => setShowStatsModal(true)}
              className="px-2 lg:px-4 py-1.5 lg:py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-lg transition-colors text-xs lg:text-sm font-medium flex items-center gap-1 lg:gap-2"
            >
              <BarChart3 size={14} className="lg:w-[18px] lg:h-[18px]" />
              <span className="hidden sm:inline">Stats</span>
            </button>
            
            <button
              onClick={() => setShowPrestigeModal(true)}
              className="px-2 lg:px-4 py-1.5 lg:py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition-colors text-xs lg:text-sm font-medium flex items-center gap-1 lg:gap-2"
            >
              <Star size={14} className="lg:w-[18px] lg:h-[18px]" />
              <span className="hidden sm:inline">Prestige</span>
            </button>
            
            <button
              onClick={() => setShowSettingsModal(true)}
              className="px-2 lg:px-4 py-1.5 lg:py-2 bg-gray-600 hover:bg-gray-500 text-white rounded-lg transition-colors text-xs lg:text-sm font-medium"
            >
              <Settings size={14} className="lg:w-[18px] lg:h-[18px]" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
