import { Business, Upgrade, Manager, PrestigeUpgrade } from '../types';

export function calculateBusinessCost(business: Business): number {
  return Math.floor(business.baseCost * Math.pow(business.growthRate, business.owned));
}

export function calculateBusinessIncome(
  business: Business,
  upgrades: Upgrade[],
  managers: Manager[],
  globalMultiplier: number
): number {
  let income = business.baseIncome * business.owned;
  
  // Apply business-specific upgrades
  upgrades
    .filter(u => u.purchased && u.type === 'business_income' && u.target === business.id)
    .forEach(u => {
      income *= u.multiplier;
    });
  
  // Apply manager bonus
  const manager = managers.find(m => m.businessId === business.id && m.hired);
  if (manager) {
    income *= manager.bonusMultiplier;
  }
  
  // Apply global multiplier
  income *= globalMultiplier;
  
  return income;
}

export function calculateBusinessInterval(
  business: Business,
  upgrades: Upgrade[]
): number {
  let interval = business.baseInterval;
  
  // Apply speed upgrades
  upgrades
    .filter(u => u.purchased && u.type === 'business_speed' && (u.target === business.id || u.target === 'all'))
    .forEach(u => {
      interval *= u.multiplier;
    });
  
  return Math.max(interval, 100); // Minimum 100ms interval
}

export function calculateGlobalMultiplier(
  upgrades: Upgrade[],
  achievements: any[],
  prestigeUpgrades: PrestigeUpgrade[]
): number {
  let multiplier = 1;
  
  // Global income upgrades
  upgrades
    .filter(u => u.purchased && u.type === 'global_income')
    .forEach(u => {
      multiplier *= u.multiplier;
    });
  
  // Achievement bonuses
  achievements
    .filter(a => a.unlocked && a.reward.type === 'multiplier')
    .forEach(a => {
      multiplier *= a.reward.value;
    });
  
  // Prestige upgrades
  prestigeUpgrades.forEach(pu => {
    if (pu.level > 0 && pu.effect.type === 'global_multiplier') {
      multiplier *= Math.pow(pu.effect.value, pu.level);
    }
  });
  
  return multiplier;
}

export function calculateClickPower(
  baseClickPower: number,
  upgrades: Upgrade[],
  globalMultiplier: number
): number {
  let power = baseClickPower;
  
  // Apply click power upgrades
  upgrades
    .filter(u => u.purchased && u.type === 'click_power')
    .forEach(u => {
      power *= u.multiplier;
    });
  
  // Apply global multiplier
  power *= globalMultiplier;
  
  return power;
}

export function calculatePrestigePoints(lifetimeEarnings: number): number {
  // Formula: sqrt(lifetimeEarnings / 1 trillion)
  const threshold = 1e12;
  if (lifetimeEarnings < threshold) return 0;
  
  return Math.floor(Math.sqrt(lifetimeEarnings / threshold));
}

export function calculateOfflineEarnings(
  businesses: Business[],
  upgrades: Upgrade[],
  managers: Manager[],
  globalMultiplier: number,
  elapsedTime: number
): number {
  let totalEarnings = 0;
  
  // Get offline earnings multiplier
  let offlineMultiplier = 0;
  upgrades
    .filter(u => u.purchased && u.type === 'offline_earnings')
    .forEach(u => {
      offlineMultiplier = Math.max(offlineMultiplier, u.multiplier);
    });
  
  // Only automated businesses earn offline
  businesses.forEach(business => {
    const manager = managers.find(m => m.businessId === business.id && m.hired);
    if (manager && business.owned > 0) {
      const interval = calculateBusinessInterval(business, upgrades);
      const income = calculateBusinessIncome(business, upgrades, managers, globalMultiplier);
      const cycles = Math.floor(elapsedTime / interval);
      totalEarnings += income * cycles * offlineMultiplier;
    }
  });
  
  return totalEarnings;
}

export function shouldCritical(critChance: number): boolean {
  return Math.random() < critChance;
}

export function getCriticalMultiplier(upgrades: Upgrade[]): { chance: number; multiplier: number } {
  let chance = 0;
  let multiplier = 2;
  
  upgrades
    .filter(u => u.purchased && u.type === 'critical_chance')
    .forEach(u => {
      chance = Math.max(chance, u.multiplier);
      multiplier = 3; // Higher tier crits give 3x
    });
  
  return { chance, multiplier };
}

export function isBusinessUnlocked(business: Business, totalCash: number): boolean {
  return totalCash >= business.unlockThreshold;
}

export function isUpgradeUnlocked(upgrade: Upgrade, totalCash: number): boolean {
  return totalCash >= upgrade.unlockThreshold;
}

export function canAfford(cost: number, currency: number): boolean {
  return currency >= cost;
}
