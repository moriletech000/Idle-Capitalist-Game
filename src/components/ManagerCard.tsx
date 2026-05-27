import React from 'react';
import { motion } from 'framer-motion';
import { Manager } from '../types';
import { useGameStore } from '../store/gameStore';
import { formatCurrency } from '../utils/formatNumber';
import { canAfford } from '../utils/gameCalculations';

interface ManagerCardProps {
  manager: Manager;
}

const RARITY_COLORS = {
  common: 'from-gray-600 to-gray-700 border-gray-500',
  rare: 'from-primary-600 to-primary-700 border-primary-400',
  epic: 'from-purple-600 to-purple-700 border-purple-400',
  legendary: 'from-yellow-600 to-orange-600 border-yellow-400',
};

export const ManagerCard: React.FC<ManagerCardProps> = ({ manager }) => {
  const cash = useGameStore(state => state.cash);
  const businesses = useGameStore(state => state.businesses);
  const hireManager = useGameStore(state => state.hireManager);
  
  const business = businesses.find(b => b.id === manager.businessId);
  const affordable = canAfford(manager.cost, cash);
  const businessOwned = business && business.owned > 0;
  
  if (manager.hired || !businessOwned) {
    return null;
  }
  
  const handleHire = () => {
    if (affordable) {
      hireManager(manager.id);
    }
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ scale: 1.05 }}
      className={`bg-gradient-to-br ${RARITY_COLORS[manager.rarity]} rounded-lg p-4 border-2 transition-all ${
        affordable ? 'cursor-pointer hover:shadow-lg' : 'opacity-60'
      }`}
      onClick={handleHire}
    >
      <div className="flex items-start gap-3">
        <div className="text-4xl">{manager.portrait}</div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-white text-lg">{manager.name}</h3>
          <p className="text-sm text-gray-200 mb-2">{manager.description}</p>
          
          <div className="flex items-center justify-between">
            <span className={`text-sm font-bold ${affordable ? 'text-green-300' : 'text-red-300'}`}>
              {formatCurrency(manager.cost)}
            </span>
            
            <span className="text-xs text-yellow-300">
              +{((manager.bonusMultiplier - 1) * 100).toFixed(0)}% bonus
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
