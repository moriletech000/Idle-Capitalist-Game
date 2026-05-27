import React from 'react';
import { useGameStore } from '../store/gameStore';
import { Modal } from './Modal';
import { formatCurrency, formatTime } from '../utils/formatNumber';
import { motion } from 'framer-motion';

export const OfflineModal: React.FC = () => {
  const isOpen = useGameStore(state => state.showOfflineModal);
  const closeOfflineModal = useGameStore(state => state.closeOfflineModal);
  const offlineEarnings = useGameStore(state => state.offlineEarnings);
  const offlineTime = useGameStore(state => state.offlineTime);
  
  return (
    <Modal isOpen={isOpen} onClose={closeOfflineModal} title="💤 Welcome Back!" size="md">
      <div className="text-center space-y-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="text-8xl"
        >
          💰
        </motion.div>
        
        <div>
          <h3 className="text-2xl font-bold text-white mb-2">
            You were away for
          </h3>
          <p className="text-3xl font-bold text-primary-400">
            {formatTime(offlineTime)}
          </p>
        </div>
        
        <div className="bg-gradient-to-r from-success/50 to-primary-900/50 border-2 border-success rounded-lg p-6">
          <p className="text-gray-300 mb-2">Your businesses earned</p>
          <p className="text-4xl font-bold text-green-400">
            {formatCurrency(offlineEarnings)}
          </p>
        </div>
        
        <button
          onClick={closeOfflineModal}
          className="w-full px-6 py-4 bg-gradient-to-r from-success to-primary-500 hover:from-success/80 hover:to-primary-400 text-white rounded-lg font-bold text-xl transition-colors"
        >
          Collect Earnings! 💰
        </button>
        
        <p className="text-sm text-gray-400">
          💡 Tip: Hire managers to earn more while offline!
        </p>
      </div>
    </Modal>
  );
};
