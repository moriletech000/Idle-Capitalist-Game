import React from 'react';
import { motion } from 'framer-motion';
import { Business } from '../types';
import { useGameStore } from '../store/gameStore';
import { formatCurrency, formatPerSecond } from '../utils/formatNumber';
import { calculateBusinessCost, calculateBusinessIncome, calculateBusinessInterval, canAfford, isBusinessUnlocked } from '../utils/gameCalculations';

interface BusinessCardProps {
  business: Business;
}

export const BusinessCard: React.FC<BusinessCardProps> = ({ business }) => {
  const cash = useGameStore(state => state.cash);
  const upgrades = useGameStore(state => state.upgrades);
  const managers = useGameStore(state => state.managers);
  const totalMultiplier = useGameStore(state => state.totalMultiplier);
  const purchaseBusiness = useGameStore(state => state.purchaseBusiness);
  const stats = useGameStore(state => state.stats);
  
  const cost = calculateBusinessCost(business);
  const income = calculateBusinessIncome(business, upgrades, managers, totalMultiplier);
  const interval = calculateBusinessInterval(business, upgrades);
  const manager = managers.find(m => m.businessId === business.id && m.hired);
  const unlocked = isBusinessUnlocked(business, stats.lifetimeEarnings);
  const affordable = canAfford(cost, cash);
  
  if (!unlocked) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.5, scale: 1 }}
        className="bg-gray-800/50 rounded-lg p-4 border-2 border-gray-700"
      >
        <div className="flex items-center gap-3">
          <div className="text-4xl opacity-30">{business.icon}</div>
          <div className="flex-1">
            <h3 className="font-bold text-gray-500">???</h3>
            <p className="text-xs text-gray-600">
              Unlock at {formatCurrency(business.unlockThreshold)}
            </p>
          </div>
        </div>
      </motion.div>
    );
  }
  
  const handlePurchase = () => {
    if (affordable) {
      purchaseBusiness(business.id);
    }
  };
  
  const incomePerSecond = business.owned > 0 ? (income / interval) * 1000 : 0;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className={`bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg p-4 border-2 transition-all ${
        affordable ? 'border-green-500 hover:border-green-400 cursor-pointer' : 'border-gray-700 opacity-75'
      }`}
      onClick={handlePurchase}
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div className="text-4xl">{business.icon}</div>
        
        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <h3 className="font-bold text-white text-lg">{business.name}</h3>
              <p className="text-xs text-gray-400 mb-2">{business.description}</p>
            </div>
            
            {business.owned > 0 && (
              <div className="bg-primary-600 text-white px-2 py-1 rounded text-sm font-bold">
                {business.owned}
              </div>
            )}
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 gap-2 text-sm mb-2">
            <div>
              <span className="text-gray-400">Cost: </span>
              <span className={affordable ? 'text-green-400 font-bold' : 'text-red-400'}>
                {formatCurrency(cost)}
              </span>
            </div>
            
            {business.owned > 0 && (
              <div>
                <span className="text-gray-400">Income: </span>
                <span className="text-yellow-400 font-bold">
                  {formatPerSecond(incomePerSecond)}
                </span>
              </div>
            )}
          </div>
          
          {/* Progress bar for automated businesses */}
          {manager && business.owned > 0 && (
            <div className="mt-2">
              <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary-500 to-success"
                  initial={{ width: 0 }}
                  animate={{ width: `${business.progress * 100}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
              <div className="flex items-center gap-1 mt-1">
                <span className="text-xs text-green-400">{manager.portrait} {manager.name}</span>
              </div>
            </div>
          )}
          
          {!manager && business.owned > 0 && (
            <div className="text-xs text-yellow-400 mt-1">
              💡 Hire a manager to automate!
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
