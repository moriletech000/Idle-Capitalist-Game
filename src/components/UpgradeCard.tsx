import React from 'react';
import { motion } from 'framer-motion';
import { Upgrade } from '../types';
import { useGameStore } from '../store/gameStore';
import { formatCurrency } from '../utils/formatNumber';
import { canAfford, isUpgradeUnlocked } from '../utils/gameCalculations';

interface UpgradeCardProps {
  upgrade: Upgrade;
}

const RARITY_COLORS = {
  common: 'from-gray-600 to-gray-700 border-gray-500',
  rare: 'from-primary-600 to-primary-700 border-primary-400',
  epic: 'from-purple-600 to-purple-700 border-purple-400',
  legendary: 'from-yellow-600 to-orange-600 border-yellow-400',
};

const RARITY_TEXT = {
  common: 'text-gray-300',
  rare: 'text-primary-300',
  epic: 'text-purple-300',
  legendary: 'text-yellow-300',
};

export const UpgradeCard: React.FC<UpgradeCardProps> = ({ upgrade }) => {
  const cash = useGameStore(state => state.cash);
  const stats = useGameStore(state => state.stats);
  const purchaseUpgrade = useGameStore(state => state.purchaseUpgrade);
  
  const unlocked = isUpgradeUnlocked(upgrade, stats.lifetimeEarnings);
  const affordable = canAfford(upgrade.cost, cash);
  
  if (!unlocked || upgrade.purchased) {
    return null;
  }
  
  const handlePurchase = () => {
    if (affordable) {
      purchaseUpgrade(upgrade.id);
    }
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ scale: 1.05 }}
      className={`bg-gradient-to-br ${RARITY_COLORS[upgrade.rarity]} rounded-lg p-4 border-2 transition-all ${
        affordable ? 'cursor-pointer hover:shadow-lg' : 'opacity-60'
      }`}
      onClick={handlePurchase}
    >
      <div className="flex items-start gap-3">
        <div className="text-3xl">{upgrade.icon}</div>
        
        <div className="flex-1 min-w-0">
          <h3 className={`font-bold text-lg ${RARITY_TEXT[upgrade.rarity]}`}>
            {upgrade.name}
          </h3>
          <p className="text-sm text-gray-200 mb-2">{upgrade.description}</p>
          
          <div className="flex items-center justify-between">
            <span className={`text-sm font-bold ${affordable ? 'text-green-300' : 'text-red-300'}`}>
              {formatCurrency(upgrade.cost)}
            </span>
            
            <span className="text-xs uppercase tracking-wide text-gray-300">
              {upgrade.rarity}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
