// Core game types

export interface Business {
  id: string;
  name: string;
  description: string;
  icon: string;
  baseCost: number;
  baseIncome: number;
  baseInterval: number; // milliseconds
  growthRate: number;
  owned: number;
  unlockThreshold: number;
  category: BusinessCategory;
  level: number;
  progress: number; // 0-1 for production progress
  lastProduction: number;
}

export type BusinessCategory = 
  | 'starter' 
  | 'food' 
  | 'entertainment' 
  | 'tech' 
  | 'industrial' 
  | 'space' 
  | 'galactic';

export interface Upgrade {
  id: string;
  name: string;
  description: string;
  cost: number;
  costType: CurrencyType;
  type: UpgradeType;
  target?: string; // business id or 'all'
  multiplier: number;
  unlockThreshold: number;
  purchased: boolean;
  rarity: Rarity;
  icon: string;
}

export type UpgradeType = 
  | 'business_income' 
  | 'business_speed' 
  | 'global_income' 
  | 'click_power' 
  | 'offline_earnings'
  | 'critical_chance'
  | 'automation';

export type CurrencyType = 'cash' | 'prestige' | 'research' | 'gems';

export type Rarity = 'common' | 'rare' | 'epic' | 'legendary';

export interface Manager {
  id: string;
  name: string;
  description: string;
  businessId: string;
  cost: number;
  rarity: Rarity;
  bonusMultiplier: number;
  hired: boolean;
  portrait: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  category: AchievementCategory;
  requirement: number;
  progress: number;
  unlocked: boolean;
  reward: AchievementReward;
  hidden: boolean;
  icon: string;
}

export type AchievementCategory = 
  | 'money' 
  | 'clicks' 
  | 'businesses' 
  | 'prestige' 
  | 'upgrades' 
  | 'hidden';

export interface AchievementReward {
  type: 'multiplier' | 'currency' | 'unlock';
  value: number;
}

export interface PrestigeUpgrade {
  id: string;
  name: string;
  description: string;
  cost: number;
  level: number;
  maxLevel: number;
  effect: PrestigeEffect;
  icon: string;
}

export interface PrestigeEffect {
  type: 'global_multiplier' | 'automation_speed' | 'offline_cap' | 'starting_cash';
  value: number;
  perLevel: number;
}

export interface ResearchNode {
  id: string;
  name: string;
  description: string;
  cost: number;
  branch: ResearchBranch;
  unlocked: boolean;
  prerequisites: string[];
  effect: ResearchEffect;
  icon: string;
}

export type ResearchBranch = 
  | 'automation' 
  | 'finance' 
  | 'technology' 
  | 'space' 
  | 'ai';

export interface ResearchEffect {
  type: string;
  value: number;
}

export interface RandomEvent {
  id: string;
  name: string;
  description: string;
  icon: string;
  duration: number; // milliseconds
  multiplier: number;
  probability: number;
}

export interface GameStats {
  totalEarnings: number;
  lifetimeEarnings: number;
  totalClicks: number;
  businessesPurchased: number;
  upgradesPurchased: number;
  prestigeCount: number;
  playtime: number;
  sessionStart: number;
  lastSave: number;
}

export interface GameSettings {
  musicVolume: number;
  sfxVolume: number;
  musicEnabled: boolean;
  sfxEnabled: boolean;
  notificationsEnabled: boolean;
  particlesEnabled: boolean;
  autosaveEnabled: boolean;
  colorblindMode: boolean;
  showFPS: boolean;
}

export interface SaveData {
  version: string;
  timestamp: number;
  cash: number;
  prestigePoints: number;
  researchTokens: number;
  gems: number;
  businesses: Business[];
  upgrades: Upgrade[];
  managers: Manager[];
  achievements: Achievement[];
  prestigeUpgrades: PrestigeUpgrade[];
  researchNodes: ResearchNode[];
  stats: GameStats;
  settings: GameSettings;
  clickPower: number;
  totalMultiplier: number;
}

export interface FloatingNumber {
  id: string;
  value: number;
  x: number;
  y: number;
  timestamp: number;
  isCritical?: boolean;
}

export interface Particle {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

export interface Notification {
  id: string;
  type: 'achievement' | 'milestone' | 'event' | 'prestige';
  title: string;
  message: string;
  timestamp: number;
  duration: number;
  icon?: string;
}
