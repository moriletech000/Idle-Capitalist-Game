import React from 'react';
import { useGameStore } from '../store/gameStore';
import { Modal } from './Modal';
import { motion } from 'framer-motion';

export const AchievementsModal: React.FC = () => {
  const isOpen = useGameStore(state => state.showAchievementsModal);
  const setIsOpen = useGameStore(state => state.setShowAchievementsModal);
  const achievements = useGameStore(state => state.achievements);
  
  const categories = ['money', 'clicks', 'businesses', 'prestige', 'upgrades', 'hidden'];
  
  return (
    <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="🏆 Achievements" size="lg">
      <div className="space-y-6">
        {categories.map(category => {
          const categoryAchievements = achievements.filter(a => a.category === category);
          const unlocked = categoryAchievements.filter(a => a.unlocked).length;
          
          return (
            <div key={category} className="bg-gray-800 rounded-lg p-4">
              <h3 className="text-xl font-bold text-primary-300 mb-4 capitalize">
                {category} ({unlocked}/{categoryAchievements.length})
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {categoryAchievements.map(achievement => {
                  if (achievement.hidden && !achievement.unlocked) {
                    return (
                      <div
                        key={achievement.id}
                        className="bg-gray-900 rounded-lg p-3 border-2 border-gray-700 opacity-50"
                      >
                        <div className="flex items-center gap-3">
                          <div className="text-2xl">❓</div>
                          <div>
                            <h4 className="font-bold text-gray-500">Hidden Achievement</h4>
                            <p className="text-xs text-gray-600">???</p>
                          </div>
                        </div>
                      </div>
                    );
                  }
                  
                  return (
                    <motion.div
                      key={achievement.id}
                      whileHover={{ scale: 1.02 }}
                      className={`rounded-lg p-3 border-2 ${
                        achievement.unlocked
                          ? 'bg-gradient-to-br from-yellow-900/50 to-orange-900/50 border-yellow-500'
                          : 'bg-gray-900 border-gray-700'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="text-2xl">{achievement.icon}</div>
                        <div className="flex-1">
                          <h4 className={`font-bold ${achievement.unlocked ? 'text-yellow-300' : 'text-gray-400'}`}>
                            {achievement.name}
                          </h4>
                          <p className="text-xs text-gray-400 mb-2">
                            {achievement.description}
                          </p>
                          
                          {!achievement.unlocked && (
                            <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-primary-500 to-success"
                                style={{
                                  width: `${Math.min((achievement.progress / achievement.requirement) * 100, 100)}%`
                                }}
                              />
                            </div>
                          )}
                          
                          {achievement.unlocked && (
                            <div className="text-xs text-green-400">
                              ✓ Unlocked! +{((achievement.reward.value - 1) * 100).toFixed(0)}% bonus
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </Modal>
  );
};
