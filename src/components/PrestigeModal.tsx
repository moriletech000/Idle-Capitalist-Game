import React from 'react';
import { useGameStore } from '../store/gameStore';
import { Modal } from './Modal';
import { calculatePrestigePoints } from '../utils/gameCalculations';
import { formatCurrency } from '../utils/formatNumber';

export const PrestigeModal: React.FC = () => {
  const isOpen = useGameStore(state => state.showPrestigeModal);
  const setIsOpen = useGameStore(state => state.setShowPrestigeModal);
  const stats = useGameStore(state => state.stats);
  const prestige = useGameStore(state => state.prestige);
  const currentPrestigePoints = useGameStore(state => state.prestigePoints);
  
  const newPrestigePoints = calculatePrestigePoints(stats.lifetimeEarnings);
  const canPrestige = newPrestigePoints > 0;
  
  const handlePrestige = () => {
    if (canPrestige) {
      prestige();
    }
  };
  
  return (
    <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="⭐ Prestige" size="md">
      <div className="space-y-6">
        <div className="text-center">
          <div className="text-6xl mb-4">⭐</div>
          <h3 className="text-2xl font-bold text-white mb-2">Reset and Ascend</h3>
          <p className="text-gray-300">
            Prestige to reset your progress and gain permanent bonuses!
          </p>
        </div>
        
        <div className="bg-gray-800 rounded-lg p-6 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-gray-300">Current Prestige Points:</span>
            <span className="text-2xl font-bold text-yellow-300">
              ⭐ {currentPrestigePoints}
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-gray-300">Lifetime Earnings:</span>
            <span className="text-xl font-bold text-green-400">
              {formatCurrency(stats.lifetimeEarnings)}
            </span>
          </div>
          
          <div className="border-t border-gray-700 pt-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-300">You will gain:</span>
              <span className="text-3xl font-bold text-yellow-300">
                ⭐ {newPrestigePoints}
              </span>
            </div>
          </div>
        </div>
        
        {!canPrestige && (
          <div className="bg-red-900/30 border border-red-500 rounded-lg p-4 text-center">
            <p className="text-red-300">
              You need at least {formatCurrency(1e12)} lifetime earnings to prestige!
            </p>
          </div>
        )}
        
        {canPrestige && (
          <div className="bg-yellow-900/30 border border-yellow-500 rounded-lg p-4">
            <h4 className="font-bold text-yellow-300 mb-2">⚠️ Warning</h4>
            <p className="text-gray-300 text-sm">
              Prestiging will reset all your businesses, upgrades, and managers. 
              Your prestige points will give you permanent bonuses to help you progress faster!
            </p>
          </div>
        )}
        
        <div className="flex gap-4">
          <button
            onClick={() => setIsOpen(false)}
            className="flex-1 px-6 py-3 bg-gray-600 hover:bg-gray-500 text-white rounded-lg font-bold transition-colors"
          >
            Cancel
          </button>
          
          <button
            onClick={handlePrestige}
            disabled={!canPrestige}
            className={`flex-1 px-6 py-3 rounded-lg font-bold transition-colors ${
              canPrestige
                ? 'bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-white'
                : 'bg-gray-700 text-gray-500 cursor-not-allowed'
            }`}
          >
            Prestige Now!
          </button>
        </div>
      </div>
    </Modal>
  );
};
