import React from 'react';
import { useGameStore } from '../store/gameStore';
import { Modal } from './Modal';
import { exportSave, importSave, deleteSave } from '../utils/saveSystem';

export const SettingsModal: React.FC = () => {
  const isOpen = useGameStore(state => state.showSettingsModal);
  const setIsOpen = useGameStore(state => state.setShowSettingsModal);
  const settings = useGameStore(state => state.settings);
  const updateSettings = useGameStore(state => state.updateSettings);
  const save = useGameStore(state => state.save);
  const reset = useGameStore(state => state.reset);
  
  const handleExport = () => {
    const saveString = exportSave();
    if (saveString) {
      navigator.clipboard.writeText(saveString);
      alert('Save exported to clipboard!');
    }
  };
  
  const handleImport = () => {
    const saveString = prompt('Paste your save code:');
    if (saveString) {
      if (importSave(saveString)) {
        alert('Save imported successfully! Reloading...');
        window.location.reload();
      } else {
        alert('Failed to import save. Invalid save code.');
      }
    }
  };
  
  const handleReset = () => {
    if (confirm('Are you sure you want to reset ALL progress? This cannot be undone!')) {
      if (confirm('Really? This will delete everything!')) {
        deleteSave();
        reset();
        alert('Game reset successfully!');
      }
    }
  };
  
  return (
    <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="⚙️ Settings" size="md">
      <div className="space-y-6">
        {/* Audio Settings */}
        <div className="bg-gray-800 rounded-lg p-4">
          <h3 className="text-xl font-bold text-primary-300 mb-4">🔊 Audio</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-gray-300">Music</label>
              <input
                type="checkbox"
                checked={settings.musicEnabled}
                onChange={(e) => updateSettings({ musicEnabled: e.target.checked })}
                className="w-6 h-6"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <label className="text-gray-300">Sound Effects</label>
              <input
                type="checkbox"
                checked={settings.sfxEnabled}
                onChange={(e) => updateSettings({ sfxEnabled: e.target.checked })}
                className="w-6 h-6"
              />
            </div>
            
            <div>
              <label className="text-gray-300 block mb-2">Music Volume</label>
              <input
                type="range"
                min="0"
                max="100"
                value={settings.musicVolume * 100}
                onChange={(e) => updateSettings({ musicVolume: parseInt(e.target.value) / 100 })}
                className="w-full"
              />
            </div>
            
            <div>
              <label className="text-gray-300 block mb-2">SFX Volume</label>
              <input
                type="range"
                min="0"
                max="100"
                value={settings.sfxVolume * 100}
                onChange={(e) => updateSettings({ sfxVolume: parseInt(e.target.value) / 100 })}
                className="w-full"
              />
            </div>
          </div>
        </div>
        
        {/* Game Settings */}
        <div className="bg-gray-800 rounded-lg p-4">
          <h3 className="text-xl font-bold text-green-300 mb-4">🎮 Game</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-gray-300">Notifications</label>
              <input
                type="checkbox"
                checked={settings.notificationsEnabled}
                onChange={(e) => updateSettings({ notificationsEnabled: e.target.checked })}
                className="w-6 h-6"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <label className="text-gray-300">Particles</label>
              <input
                type="checkbox"
                checked={settings.particlesEnabled}
                onChange={(e) => updateSettings({ particlesEnabled: e.target.checked })}
                className="w-6 h-6"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <label className="text-gray-300">Autosave</label>
              <input
                type="checkbox"
                checked={settings.autosaveEnabled}
                onChange={(e) => updateSettings({ autosaveEnabled: e.target.checked })}
                className="w-6 h-6"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <label className="text-gray-300">Colorblind Mode</label>
              <input
                type="checkbox"
                checked={settings.colorblindMode}
                onChange={(e) => updateSettings({ colorblindMode: e.target.checked })}
                className="w-6 h-6"
              />
            </div>
          </div>
        </div>
        
        {/* Save Management */}
        <div className="bg-gray-800 rounded-lg p-4">
          <h3 className="text-xl font-bold text-yellow-300 mb-4">💾 Save Management</h3>
          
          <div className="space-y-2">
            <button
              onClick={save}
              className="w-full px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-lg transition-colors"
            >
              💾 Save Now
            </button>
            
            <button
              onClick={handleExport}
              className="w-full px-4 py-2 bg-green-600 hover:bg-green-500 text-white rounded-lg transition-colors"
            >
              📤 Export Save
            </button>
            
            <button
              onClick={handleImport}
              className="w-full px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition-colors"
            >
              📥 Import Save
            </button>
            
            <button
              onClick={handleReset}
              className="w-full px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors"
            >
              🗑️ Reset Game
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
