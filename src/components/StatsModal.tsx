import React from 'react';
import { useGameStore } from '../store/gameStore';
import { Modal } from './Modal';
import { formatCurrency, formatTime, formatNumber } from '../utils/formatNumber';

export const StatsModal: React.FC = () => {
  const isOpen = useGameStore(state => state.showStatsModal);
  const setIsOpen = useGameStore(state => state.setShowStatsModal);
  const stats = useGameStore(state => state.stats);
  const earningsPerSecond = useGameStore(state => state.earningsPerSecond);
  const totalMultiplier = useGameStore(state => state.totalMultiplier);
  const clickPower = useGameStore(state => state.clickPower);
  const businesses = useGameStore(state => state.businesses);
  const upgrades = useGameStore(state => state.upgrades);
  const managers = useGameStore(state => state.managers);
  const achievements = useGameStore(state => state.achievements);
  
  const totalBusinesses = businesses.reduce((sum, b) => sum + b.owned, 0);
  const purchasedUpgrades = upgrades.filter(u => u.purchased).length;
  const hiredManagers = managers.filter(m => m.hired).length;
  const unlockedAchievements = achievements.filter(a => a.unlocked).length;
  
  return (
    <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="📊 Statistics" size="lg">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Currency Stats */}
        <div className="bg-gray-800 rounded-lg p-4">
          <h3 className="text-xl font-bold text-primary-300 mb-4">💰 Currency</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-300">Total Earnings:</span>
              <span className="text-white font-bold">{formatCurrency(stats.totalEarnings)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Lifetime Earnings:</span>
              <span className="text-white font-bold">{formatCurrency(stats.lifetimeEarnings)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Earnings Per Second:</span>
              <span className="text-green-400 font-bold">{formatCurrency(earningsPerSecond)}/s</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Click Power:</span>
              <span className="text-yellow-400 font-bold">{formatCurrency(clickPower)}</span>
            </div>
          </div>
        </div>
        
        {/* Multipliers */}
        <div className="bg-gray-800 rounded-lg p-4">
          <h3 className="text-xl font-bold text-purple-300 mb-4">✨ Multipliers</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-300">Global Multiplier:</span>
              <span className="text-white font-bold">×{formatNumber(totalMultiplier, 2)}</span>
            </div>
          </div>
        </div>
        
        {/* Progress Stats */}
        <div className="bg-gray-800 rounded-lg p-4">
          <h3 className="text-xl font-bold text-green-300 mb-4">📈 Progress</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-300">Total Clicks:</span>
              <span className="text-white font-bold">{formatNumber(stats.totalClicks, 0)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Businesses Owned:</span>
              <span className="text-white font-bold">{totalBusinesses}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Upgrades Purchased:</span>
              <span className="text-white font-bold">{purchasedUpgrades}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Managers Hired:</span>
              <span className="text-white font-bold">{hiredManagers}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Achievements:</span>
              <span className="text-white font-bold">{unlockedAchievements}/{achievements.length}</span>
            </div>
          </div>
        </div>
        
        {/* Time Stats */}
        <div className="bg-gray-800 rounded-lg p-4">
          <h3 className="text-xl font-bold text-yellow-300 mb-4">⏰ Time</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-300">Total Playtime:</span>
              <span className="text-white font-bold">{formatTime(stats.playtime)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Prestige Count:</span>
              <span className="text-white font-bold">{stats.prestigeCount}</span>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};
