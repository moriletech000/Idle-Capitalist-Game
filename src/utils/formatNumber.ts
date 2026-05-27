// Format large numbers with suffixes
const SUFFIXES = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'Dc', 'Ud', 'Dd', 'Td', 'Qad', 'Qid', 'Sxd', 'Spd', 'Ocd', 'Nod', 'Vg', 'Uvg'];

export function formatNumber(num: number, decimals: number = 2): string {
  if (num === 0) return '0';
  if (num < 0) return '-' + formatNumber(-num, decimals);
  
  // For numbers less than 1000, show as is
  if (num < 1000) {
    return num.toFixed(decimals).replace(/\.?0+$/, '');
  }
  
  // Calculate the suffix index
  const tier = Math.floor(Math.log10(num) / 3);
  
  // If we've exceeded our suffix list, use scientific notation
  if (tier >= SUFFIXES.length) {
    return num.toExponential(decimals);
  }
  
  // Calculate the scaled number
  const suffix = SUFFIXES[tier];
  const scale = Math.pow(10, tier * 3);
  const scaled = num / scale;
  
  return scaled.toFixed(decimals).replace(/\.?0+$/, '') + suffix;
}

export function formatCurrency(num: number, decimals: number = 2): string {
  return '$' + formatNumber(num, decimals);
}

export function formatTime(milliseconds: number): string {
  const seconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  
  if (days > 0) {
    return `${days}d ${hours % 24}h`;
  } else if (hours > 0) {
    return `${hours}h ${minutes % 60}m`;
  } else if (minutes > 0) {
    return `${minutes}m ${seconds % 60}s`;
  } else {
    return `${seconds}s`;
  }
}

export function formatPerSecond(num: number): string {
  return formatCurrency(num, 2) + '/s';
}

export function abbreviateNumber(num: number): string {
  return formatNumber(num, 0);
}

export function parseFormattedNumber(str: string): number {
  // Remove currency symbols
  str = str.replace(/[$,]/g, '');
  
  // Check for suffix
  const match = str.match(/^([\d.]+)([KMBTQ][a-z]*)$/i);
  if (match) {
    const value = parseFloat(match[1]);
    const suffix = match[2].toUpperCase();
    const index = SUFFIXES.indexOf(suffix);
    if (index !== -1) {
      return value * Math.pow(10, index * 3);
    }
  }
  
  return parseFloat(str) || 0;
}
