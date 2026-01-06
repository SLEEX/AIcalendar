import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';
import { getSettings, saveSettings } from '../lib/storage';
import { format } from 'date-fns';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDate: Date;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, selectedDate }) => {
  const [apiKey, setApiKey] = useState('');
  const [theme, setTheme] = useState('');
  const [style, setStyle] = useState('Digital Art');
  const dateKey = format(selectedDate, 'yyyy-MM-dd');

  useEffect(() => {
    if (isOpen) {
      const s = getSettings();
      setApiKey(s.apiKey);
      setTheme(s.futureThemes[dateKey] || '');
      setStyle(s.defaultStyle);
    }
  }, [isOpen, dateKey]);

  const handleSave = () => {
    const s = getSettings();
    s.apiKey = apiKey;
    s.futureThemes[dateKey] = theme;
    s.defaultStyle = style;
    saveSettings(s);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl p-6 animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-serif text-gray-900">Customize</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-900"><X size={20}/></button>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">NanoBanana API Key</label>
            <input 
              type="password" 
              value={apiKey} 
              onChange={e => setApiKey(e.target.value)}
              className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-black/5"
              placeholder="sk-..."
            />
          </div>

          <div className="border-t border-gray-100 pt-6">
            <h4 className="text-sm font-medium text-gray-900 mb-4">
              Theme for {format(selectedDate, 'MMMM d, yyyy')}
            </h4>
            
            <div className="space-y-4">
               <div>
                <label className="block text-xs text-gray-500 mb-1">Prompt / Keyword</label>
                <input 
                  type="text" 
                  value={theme}
                  onChange={e => setTheme(e.target.value)}
                  className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-black/5"
                  placeholder="e.g. Cyberpunk City, Zen Garden..."
                />
               </div>

               <div>
                <label className="block text-xs text-gray-500 mb-1">Art Style</label>
                <select 
                  value={style}
                  onChange={e => setStyle(e.target.value)}
                  className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-black/5"
                >
                  <option>Digital Art</option>
                  <option>Watercolor</option>
                  <option>Oil Painting</option>
                  <option>Minimalist Vector</option>
                  <option>Ukiyo-e</option>
                </select>
               </div>
            </div>
          </div>

          <button 
            onClick={handleSave}
            className="w-full bg-black text-white rounded-xl py-3 font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
          >
            <Save size={18} />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};
