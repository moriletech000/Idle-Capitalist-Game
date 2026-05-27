import { create } from 'zustand';
import { Business, Upgrade, Manager, Achievement, GameStats, GameSettings, SaveData, Notification, PrestigeUpgrade } from '../types';
import { INITIAL_BUSINESSES } from '../data/businesses';
import { INITIAL_UPGRADES } from '../data/upgrades';
import { INITIAL_MANAGERS } from '../data/managers';
import { INITIAL_ACHIEVEMENTS } from '../data/achievements';
import {
  calculateBusinessCost,
  calculateBusinessIncome,
  calculateBusinessInterval,
  calculateGlobalMultiplier,
  calculateClickPower,
  calculatePrestigePoints,
  calculateOfflineEarnings,
  canAfford,
  isBusinessUnlocked,
  isUpgradeUnlocked,
  getCriticalMultiplier,
  shouldCritical,
} from '../utils/gameCalculations';
import { saveGame, loadGame, calculateOfflineTime } from '../utils/saveSystem';

interface GameState {
  // Resources
  cash: number;
  prestigePoints: number;
  researchTokens: number;
  gems: number;
  
  // Game entities
  businesses: Business[];
  upgrades: Upgrade[];
  managers: Manager[];
  achievements: Achievement[];
  prestigeUpgrades: PrestigeUpgrade[];
  
  // Game state
  stats: GameStats;
  settings: GameSettings;
  notifications: Notification[];
  
  // Computed values
  clickPower: number;
  totalMultiplier: number;
  earningsPerSecond: number;
  
  // UI state
  showPrestigeModal: boolean;
  showSettingsModal: boolean;
  showAchievementsModal: boolean;
  showStatsModal: boolean;
  showOfflineModal: boolean;
  offlineEarnings: number;
  offlineTime: number;
  
  // Actions
  initialize: () => void;
  tick: (deltaTime: number) => void;
  click: () => void;
  purchaseBusiness: (businessId: string) => void;
  purchaseUpgrade: (upgradeId: string) => void;
  hireManager: (managerId: string) => void;
  prestige: () => void;
  updateSettings: (settings: Partial<GameSettings>) => void;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp'>) => void;
  removeNotification: (id: string) => void;
  setShowPrestigeModal: (show: boolean) => void;
  setShowSettingsModal: (show: boolean) => void;
  setShowAchievementsModal: (show: boolean) => void;
  setShowStatsModal: (show: boolean) => void;
  closeOfflineModal: () => void;
  save: () => void;
  load: () => void;
  reset: () => void;
}

const DEFAULT_SETTINGS: GameSettings = {
  musicVolume: 0.5,
  sfxVolume: 0.7,
  musicEnabled: true,
  sfxEnabled: true,
  notificationsEnabled: true,
  particlesEnabled: true,
  autosaveEnabled: true,
  colorblindMode: false,
  showFPS: false,
};

const DEFAULT_STATS: GameStats = {
  totalEarnings: 0,
  lifetimeEarnings: 0,
  totalClicks: 0,
  businessesPurchased: 0,
  upgradesPurchased: 0,
  prestigeCount: 0,
  playtime: 0,
  sessionStart: Date.now(),
  lastSave: Date.now(),
};

export const useGameStore = create<GameState>((set, get) => ({
  // Initial state
  cash: 0,
  prestigePoints: 0,
  researchTokens: 0,
  gems: 0,
  
  businesses: INITIAL_BUSINESSES.map(b => ({
    ...b,
    owned: 0,
    level: 0,
    progress: 0,
    lastProduction: Date.now(),
  })),
  
  upgrades: [...INITIAL_UPGRADES],
  managers: [...INITIAL_MANAGERS],
  achievements: [...INITIAL_ACHIEVEMENTS],
  prestigeUpgrades: [],
  
  stats: { ...DEFAULT_STATS },
  settings: { ...DEFAULT_SETTINGS },
  notifications: [],
  
  clickPower: 1,
  totalMultiplier: 1,
  earningsPerSecond: 0,
  
  showPrestigeModal: false,
  showSettingsModal: false,
  showAchievementsModal: false,
  showStatsModal: false,
  showOfflineModal: false,
  offlineEarnings: 0,
  offlineTime: 0,
  
  initialize: () => {
    const state = get();
    state.load();
    
    // Check for offline earnings
    const offlineTime = calculateOfflineTime();
    if (offlineTime > 60000) { // More than 1 minute offline
      const offlineEarnings = calculateOfflineEarnings(
        state.businesses,
        state.upgrades,
        state.managers,
        state.totalMultiplier,
        offlineTime
      );
      
      if (offlineEarnings > 0) {
        set({
          offlineEarnings,
          offlineTime,
          showOfflineModal: true,
        });
      }
    }
    
    // Start autosave interval
    setInterval(() => {
      if (get().settings.autosaveEnabled) {
        get().save();
      }
    }, 10000); // Autosave every 10 seconds
  },
  
  tick: (deltaTime: number) => {
    const state = get();
    const now = Date.now();
    
    let totalEarnings = 0;
    const updatedBusinesses = state.businesses.map(business => {
      if (business.owned === 0) return business;
      
      // Check if business has a manager
      const manager = state.managers.find(m => m.businessId === business.id && m.hired);
      if (!manager) return business;
      
      // Update progress
      const interval = calculateBusinessInterval(business, state.upgrades);
      const newProgress = business.progress + (deltaTime / interval);
      
      if (newProgress >= 1) {
        // Production complete
        const income = calculateBusinessIncome(business, state.upgrades, state.managers, state.totalMultiplier);
        
        // Check for critical
        const { chance, multiplier } = getCriticalMultiplier(state.upgrades);
        const isCrit = shouldCritical(chance);
        const finalIncome = isCrit ? income * multiplier : income;
        
        totalEarnings += finalIncome;
        
        return {
          ...business,
          progress: newProgress - 1,
          lastProduction: now,
        };
      }
      
      return {
        ...business,
        progress: newProgress,
      };
    });
    
    // Calculate earnings per second
    let eps = 0;
    updatedBusinesses.forEach(business => {
      if (business.owned > 0) {
        const manager = state.managers.find(m => m.businessId === business.id && m.hired);
        if (manager) {
          const interval = calculateBusinessInterval(business, state.upgrades);
          const income = calculateBusinessIncome(business, state.upgrades, state.managers, state.totalMultiplier);
          eps += (income / interval) * 1000;
        }
      }
    });
    
    // Update stats
    const updatedStats = {
      ...state.stats,
      totalEarnings: state.stats.totalEarnings + totalEarnings,
      lifetimeEarnings: state.stats.lifetimeEarnings + totalEarnings,
      playtime: state.stats.playtime + deltaTime,
    };
    
    // Check achievements
    const updatedAchievements = state.achievements.map(achievement => {
      if (achievement.unlocked) return achievement;
      
      let progress = achievement.progress;
      
      switch (achievement.category) {
        case 'money':
          progress = updatedStats.lifetimeEarnings;
          break;
        case 'clicks':
          progress = updatedStats.totalClicks;
          break;
        case 'businesses':
          progress = updatedStats.businessesPurchased;
          break;
        case 'prestige':
          progress = updatedStats.prestigeCount;
          break;
        case 'upgrades':
          progress = updatedStats.upgradesPurchased;
          break;
      }
      
      const unlocked = progress >= achievement.requirement;
      
      if (unlocked && !achievement.unlocked) {
        // Achievement unlocked!
        get().addNotification({
          type: 'achievement',
          title: 'Achievement Unlocked!',
          message: achievement.name,
          duration: 5000,
          icon: achievement.icon,
        });
      }
      
      return {
        ...achievement,
        progress,
        unlocked,
      };
    });
    
    // Recalculate multipliers
    const totalMultiplier = calculateGlobalMultiplier(state.upgrades, updatedAchievements, state.prestigeUpgrades);
    const clickPower = calculateClickPower(1, state.upgrades, totalMultiplier);
    
    set({
      cash: state.cash + totalEarnings,
      businesses: updatedBusinesses,
      stats: updatedStats,
      achievements: updatedAchievements,
      totalMultiplier,
      clickPower,
      earningsPerSecond: eps,
    });
  },
  
  click: () => {
    const state = get();
    const { chance, multiplier } = getCriticalMultiplier(state.upgrades);
    const isCrit = shouldCritical(chance);
    const earnings = isCrit ? state.clickPower * multiplier : state.clickPower;
    
    set({
      cash: state.cash + earnings,
      stats: {
        ...state.stats,
        totalClicks: state.stats.totalClicks + 1,
        totalEarnings: state.stats.totalEarnings + earnings,
        lifetimeEarnings: state.stats.lifetimeEarnings + earnings,
      },
    });
  },
  
  purchaseBusiness: (businessId: string) => {
    const state = get();
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    
    const cost = calculateBusinessCost(business);
    if (!canAfford(cost, state.cash)) return;
    
    const updatedBusinesses = state.businesses.map(b =>
      b.id === businessId
        ? { ...b, owned: b.owned + 1, level: b.level + 1 }
        : b
    );
    
    set({
      cash: state.cash - cost,
      businesses: updatedBusinesses,
      stats: {
        ...state.stats,
        businessesPurchased: state.stats.businessesPurchased + 1,
      },
    });
  },
  
  purchaseUpgrade: (upgradeId: string) => {
    const state = get();
    const upgrade = state.upgrades.find(u => u.id === upgradeId);
    if (!upgrade || upgrade.purchased) return;
    
    if (!canAfford(upgrade.cost, state.cash)) return;
    
    const updatedUpgrades = state.upgrades.map(u =>
      u.id === upgradeId ? { ...u, purchased: true } : u
    );
    
    // Recalculate multipliers
    const totalMultiplier = calculateGlobalMultiplier(updatedUpgrades, state.achievements, state.prestigeUpgrades);
    const clickPower = calculateClickPower(1, updatedUpgrades, totalMultiplier);
    
    set({
      cash: state.cash - upgrade.cost,
      upgrades: updatedUpgrades,
      totalMultiplier,
      clickPower,
      stats: {
        ...state.stats,
        upgradesPurchased: state.stats.upgradesPurchased + 1,
      },
    });
  },
  
  hireManager: (managerId: string) => {
    const state = get();
    const manager = state.managers.find(m => m.id === managerId);
    if (!manager || manager.hired) return;
    
    if (!canAfford(manager.cost, state.cash)) return;
    
    const updatedManagers = state.managers.map(m =>
      m.id === managerId ? { ...m, hired: true } : m
    );
    
    set({
      cash: state.cash - manager.cost,
      managers: updatedManagers,
    });
    
    get().addNotification({
      type: 'milestone',
      title: 'Manager Hired!',
      message: `${manager.name} will now automate ${manager.description}`,
      duration: 5000,
      icon: manager.portrait,
    });
  },
  
  prestige: () => {
    const state = get();
    const prestigePoints = calculatePrestigePoints(state.stats.lifetimeEarnings);
    
    if (prestigePoints === 0) return;
    
    // Reset game but keep prestige points and stats
    set({
      cash: 0,
      prestigePoints: state.prestigePoints + prestigePoints,
      businesses: INITIAL_BUSINESSES.map(b => ({
        ...b,
        owned: 0,
        level: 0,
        progress: 0,
        lastProduction: Date.now(),
      })),
      upgrades: INITIAL_UPGRADES.map(u => ({ ...u, purchased: false })),
      managers: INITIAL_MANAGERS.map(m => ({ ...m, hired: false })),
      stats: {
        ...state.stats,
        totalEarnings: 0,
        prestigeCount: state.stats.prestigeCount + 1,
      },
      showPrestigeModal: false,
    });
    
    get().addNotification({
      type: 'prestige',
      title: 'Prestige!',
      message: `You gained ${prestigePoints} prestige points!`,
      duration: 5000,
      icon: '⭐',
    });
  },
  
  updateSettings: (newSettings: Partial<GameSettings>) => {
    set({
      settings: {
        ...get().settings,
        ...newSettings,
      },
    });
  },
  
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp'>) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newNotification: Notification = {
      ...notification,
      id,
      timestamp: Date.now(),
    };
    
    set({
      notifications: [...get().notifications, newNotification],
    });
    
    // Auto-remove after duration
    setTimeout(() => {
      get().removeNotification(id);
    }, notification.duration);
  },
  
  removeNotification: (id: string) => {
    set({
      notifications: get().notifications.filter(n => n.id !== id),
    });
  },
  
  setShowPrestigeModal: (show: boolean) => set({ showPrestigeModal: show }),
  setShowSettingsModal: (show: boolean) => set({ showSettingsModal: show }),
  setShowAchievementsModal: (show: boolean) => set({ showAchievementsModal: show }),
  setShowStatsModal: (show: boolean) => set({ showStatsModal: show }),
  
  closeOfflineModal: () => {
    const state = get();
    set({
      cash: state.cash + state.offlineEarnings,
      showOfflineModal: false,
    });
  },
  
  save: () => {
    const state = get();
    const saveData: SaveData = {
      version: '1.0.0',
      timestamp: Date.now(),
      cash: state.cash,
      prestigePoints: state.prestigePoints,
      researchTokens: state.researchTokens,
      gems: state.gems,
      businesses: state.businesses,
      upgrades: state.upgrades,
      managers: state.managers,
      achievements: state.achievements,
      prestigeUpgrades: state.prestigeUpgrades,
      researchNodes: [],
      stats: {
        ...state.stats,
        lastSave: Date.now(),
      },
      settings: state.settings,
      clickPower: state.clickPower,
      totalMultiplier: state.totalMultiplier,
    };
    
    saveGame(saveData);
  },
  
  load: () => {
    const saveData = loadGame();
    if (!saveData) return;
    
    set({
      cash: saveData.cash,
      prestigePoints: saveData.prestigePoints,
      researchTokens: saveData.researchTokens,
      gems: saveData.gems,
      businesses: saveData.businesses,
      upgrades: saveData.upgrades,
      managers: saveData.managers,
      achievements: saveData.achievements,
      prestigeUpgrades: saveData.prestigeUpgrades,
      stats: saveData.stats,
      settings: saveData.settings,
      clickPower: saveData.clickPower,
      totalMultiplier: saveData.totalMultiplier,
    });
  },
  
  reset: () => {
    set({
      cash: 0,
      prestigePoints: 0,
      researchTokens: 0,
      gems: 0,
      businesses: INITIAL_BUSINESSES.map(b => ({
        ...b,
        owned: 0,
        level: 0,
        progress: 0,
        lastProduction: Date.now(),
      })),
      upgrades: INITIAL_UPGRADES.map(u => ({ ...u, purchased: false })),
      managers: INITIAL_MANAGERS.map(m => ({ ...m, hired: false })),
      achievements: INITIAL_ACHIEVEMENTS.map(a => ({ ...a, progress: 0, unlocked: false })),
      prestigeUpgrades: [],
      stats: { ...DEFAULT_STATS, sessionStart: Date.now() },
      settings: { ...DEFAULT_SETTINGS },
      notifications: [],
      clickPower: 1,
      totalMultiplier: 1,
      earningsPerSecond: 0,
    });
  },
}));
