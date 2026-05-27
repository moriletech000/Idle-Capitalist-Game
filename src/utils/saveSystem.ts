import { SaveData } from '../types';

const SAVE_KEY = 'idle_capitalist_save';
const SAVE_VERSION = '1.0.0';

export function saveGame(data: SaveData): boolean {
  try {
    const saveData: SaveData = {
      ...data,
      version: SAVE_VERSION,
      timestamp: Date.now(),
    };
    
    const compressed = JSON.stringify(saveData);
    const checksum = generateChecksum(compressed);
    
    const saveObject = {
      data: compressed,
      checksum,
    };
    
    localStorage.setItem(SAVE_KEY, JSON.stringify(saveObject));
    return true;
  } catch (error) {
    console.error('Failed to save game:', error);
    return false;
  }
}

export function loadGame(): SaveData | null {
  try {
    const saved = localStorage.getItem(SAVE_KEY);
    if (!saved) return null;
    
    const saveObject = JSON.parse(saved);
    const { data, checksum } = saveObject;
    
    // Verify checksum
    if (generateChecksum(data) !== checksum) {
      console.error('Save data corrupted - checksum mismatch');
      return null;
    }
    
    const saveData: SaveData = JSON.parse(data);
    
    // Version migration if needed
    if (saveData.version !== SAVE_VERSION) {
      return migrateSave(saveData);
    }
    
    return saveData;
  } catch (error) {
    console.error('Failed to load game:', error);
    return null;
  }
}

export function exportSave(): string {
  const saved = localStorage.getItem(SAVE_KEY);
  if (!saved) return '';
  
  // Base64 encode for easy sharing
  return btoa(saved);
}

export function importSave(encoded: string): boolean {
  try {
    const decoded = atob(encoded);
    const saveObject = JSON.parse(decoded);
    
    // Validate structure
    if (!saveObject.data || !saveObject.checksum) {
      throw new Error('Invalid save format');
    }
    
    // Verify checksum
    if (generateChecksum(saveObject.data) !== saveObject.checksum) {
      throw new Error('Save data corrupted');
    }
    
    localStorage.setItem(SAVE_KEY, decoded);
    return true;
  } catch (error) {
    console.error('Failed to import save:', error);
    return false;
  }
}

export function deleteSave(): void {
  localStorage.removeItem(SAVE_KEY);
}

export function hasSave(): boolean {
  return localStorage.getItem(SAVE_KEY) !== null;
}

function generateChecksum(data: string): string {
  let hash = 0;
  for (let i = 0; i < data.length; i++) {
    const char = data.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return hash.toString(36);
}

function migrateSave(oldSave: SaveData): SaveData {
  // Handle version migrations here
  // For now, just update the version
  return {
    ...oldSave,
    version: SAVE_VERSION,
  };
}

export function calculateOfflineTime(): number {
  try {
    const saved = localStorage.getItem(SAVE_KEY);
    if (!saved) return 0;
    
    const saveObject = JSON.parse(saved);
    const saveData: SaveData = JSON.parse(saveObject.data);
    
    const now = Date.now();
    const lastSave = saveData.timestamp;
    
    return now - lastSave;
  } catch (error) {
    return 0;
  }
}
