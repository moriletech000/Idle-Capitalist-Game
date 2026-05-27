import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../store/gameStore';

export const NotificationContainer: React.FC = () => {
  const notifications = useGameStore(state => state.notifications);
  const settings = useGameStore(state => state.settings);
  
  if (!settings.notificationsEnabled) return null;
  
  return (
    <div className="fixed top-20 right-4 z-40 space-y-2 pointer-events-none">
      <AnimatePresence>
        {notifications.map(notification => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, x: 100, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.8 }}
            className="bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg shadow-lg p-4 min-w-[300px] border-2 border-white/20 pointer-events-auto"
          >
            <div className="flex items-start gap-3">
              {notification.icon && (
                <div className="text-3xl">{notification.icon}</div>
              )}
              <div className="flex-1">
                <h4 className="font-bold text-lg">{notification.title}</h4>
                <p className="text-sm text-primary-100">{notification.message}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
