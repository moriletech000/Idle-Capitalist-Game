import React, { useEffect, useState } from 'react';
import { useGameStore } from './store/gameStore';
import { useGameLoop } from './hooks/useGameLoop';
import { CurrencyBar } from './components/CurrencyBar';
import { ClickButton } from './components/ClickButton';
import { BusinessCard } from './components/BusinessCard';
import { UpgradeCard } from './components/UpgradeCard';
import { ManagerCard } from './components/ManagerCard';
import { StatsModal } from './components/StatsModal';
import { PrestigeModal } from './components/PrestigeModal';
import { AchievementsModal } from './components/AchievementsModal';
import { OfflineModal } from './components/OfflineModal';
import { SettingsModal } from './components/SettingsModal';
import { NotificationContainer } from './components/NotificationContainer';
import { motion } from 'framer-motion';
import { Store, TrendingUp, Users, Trophy } from 'lucide-react';

function App() {
  const initialize = useGameStore(state => state.initialize);
  const businesses = useGameStore(state => state.businesses);
  const upgrades = useGameStore(state => state.upgrades);
  const managers = useGameStore(state => state.managers);
  const setShowAchievementsModal = useGameStore(state => state.setShowAchievementsModal);
  const [activeTab, setActiveTab] = useState<'businesses' | 'upgrades' | 'managers'>('businesses');
  
  useGameLoop();
  
  useEffect(() => {
    initialize();
  }, [initialize]);
  
  const availableUpgrades = upgrades.filter(u => !u.purchased);
  const availableManagers = managers.filter(m => !m.hired);
  
  return (
    <div className="min-h-screen bg-gray-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        {/* Animated gradient orbs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-600/30 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-primary-700/25 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
        
        {/* Animated grid pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        
        {/* Floating particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-primary-400/40 rounded-full animate-float-particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${10 + Math.random() * 10}s`,
              }}
            ></div>
          ))}
        </div>
      </div>
      
      {/* Content with higher z-index */}
      <div className="relative z-10">
      {/* Currency Bar */}
      <CurrencyBar />
      
      {/* Main Content */}
      <div className="container mx-auto px-4 pt-24 pb-20 lg:pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
          {/* Left Column: Click Button */}
          <div className="lg:col-span-1 order-1 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gray-800/50 backdrop-blur rounded-xl p-4 lg:p-6 border-2 border-primary-500/30 lg:sticky lg:top-24"
            >
              <ClickButton />
              
              <div className="mt-4 lg:mt-6 space-y-2">
                <button
                  onClick={() => setShowAchievementsModal(true)}
                  className="w-full px-4 py-2 lg:py-3 bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-500 hover:to-orange-500 text-white rounded-lg transition-colors font-bold flex items-center justify-center gap-2 text-sm lg:text-base"
                >
                  <Trophy size={18} className="lg:w-5 lg:h-5" />
                  Achievements
                </button>
              </div>
            </motion.div>
          </div>
          
          {/* Right Column: Businesses/Upgrades/Managers */}
          <div className="lg:col-span-2 order-2 lg:order-2">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gray-800/50 backdrop-blur rounded-xl p-4 lg:p-6 border-2 border-primary-500/30"
            >
              {/* Tabs */}
              <div className="flex gap-1 lg:gap-2 mb-4 lg:mb-6 border-b border-gray-700 overflow-x-auto">
                <button
                  onClick={() => setActiveTab('businesses')}
                  className={`px-3 lg:px-6 py-2 lg:py-3 font-bold transition-colors flex items-center gap-1 lg:gap-2 whitespace-nowrap text-sm lg:text-base ${
                    activeTab === 'businesses'
                      ? 'text-primary-400 border-b-2 border-primary-400'
                      : 'text-gray-400 hover:text-gray-300'
                  }`}
                >
                  <Store size={16} className="lg:w-5 lg:h-5" />
                  <span className="hidden sm:inline">Businesses</span>
                  <span className="sm:hidden">Biz</span>
                </button>
                
                <button
                  onClick={() => setActiveTab('upgrades')}
                  className={`px-3 lg:px-6 py-2 lg:py-3 font-bold transition-colors relative flex items-center gap-1 lg:gap-2 whitespace-nowrap text-sm lg:text-base ${
                    activeTab === 'upgrades'
                      ? 'text-primary-400 border-b-2 border-primary-400'
                      : 'text-gray-400 hover:text-gray-300'
                  }`}
                >
                  <TrendingUp size={16} className="lg:w-5 lg:h-5" />
                  Upgrades
                  {availableUpgrades.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 lg:w-5 lg:h-5 flex items-center justify-center">
                      {availableUpgrades.length}
                    </span>
                  )}
                </button>
                
                <button
                  onClick={() => setActiveTab('managers')}
                  className={`px-3 lg:px-6 py-2 lg:py-3 font-bold transition-colors relative flex items-center gap-1 lg:gap-2 whitespace-nowrap text-sm lg:text-base ${
                    activeTab === 'managers'
                      ? 'text-primary-400 border-b-2 border-primary-400'
                      : 'text-gray-400 hover:text-gray-300'
                  }`}
                >
                  <Users size={16} className="lg:w-5 lg:h-5" />
                  Managers
                  {availableManagers.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 lg:w-5 lg:h-5 flex items-center justify-center">
                      {availableManagers.length}
                    </span>
                  )}
                </button>
              </div>
              
              {/* Content */}
              <div className="space-y-2 lg:space-y-3 max-h-[calc(100vh-300px)] lg:max-h-[calc(100vh-300px)] overflow-y-auto pr-1 lg:pr-2">
                {activeTab === 'businesses' && (
                  <>
                    {businesses.map(business => (
                      <BusinessCard key={business.id} business={business} />
                    ))}
                  </>
                )}
                
                {activeTab === 'upgrades' && (
                  <>
                    {availableUpgrades.length === 0 ? (
                      <div className="text-center py-12 text-gray-400">
                        <div className="text-6xl mb-4">✨</div>
                        <p className="text-xl">No upgrades available yet!</p>
                        <p className="text-sm mt-2">Keep earning to unlock more upgrades.</p>
                      </div>
                    ) : (
                      availableUpgrades.map(upgrade => (
                        <UpgradeCard key={upgrade.id} upgrade={upgrade} />
                      ))
                    )}
                  </>
                )}
                
                {activeTab === 'managers' && (
                  <>
                    {availableManagers.length === 0 ? (
                      <div className="text-center py-12 text-gray-400">
                        <div className="text-6xl mb-4">👔</div>
                        <p className="text-xl">All managers hired!</p>
                        <p className="text-sm mt-2">Your businesses are fully automated.</p>
                      </div>
                    ) : (
                      availableManagers.map(manager => (
                        <ManagerCard key={manager.id} manager={manager} />
                      ))
                    )}
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      
      {/* Modals */}
      <StatsModal />
      <PrestigeModal />
      <AchievementsModal />
      <OfflineModal />
      <SettingsModal />
      
      {/* Notifications */}
      <NotificationContainer />
      
      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-gray-900/80 backdrop-blur border-t border-gray-700 py-1.5 lg:py-2 px-2 lg:px-4 text-center text-xs lg:text-sm text-gray-400 z-20">
        <p className="hidden sm:inline">Idle Capitalist v1.0.0 | Made with ❤️ | Save often!</p>
        <p className="sm:hidden">Idle Capitalist v1.0.0</p>
      </div>
      </div>
    </div>
  );
}

export default App;
