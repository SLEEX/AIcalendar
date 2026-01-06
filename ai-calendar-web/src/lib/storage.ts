import type { DailyContent, UserSettings } from './types';

const KEY_SETTINGS = 'ai-calendar-settings';
const KEY_CONTENT_PREFIX = 'ai-calendar-content-';

export const getSettings = (): UserSettings => {
  const s = localStorage.getItem(KEY_SETTINGS);
  return s ? JSON.parse(s) : { apiKey: '', futureThemes: {}, defaultStyle: 'Digital Art' };
};

export const saveSettings = (settings: UserSettings) => {
  localStorage.setItem(KEY_SETTINGS, JSON.stringify(settings));
};

export const getDailyContent = (date: string): DailyContent | null => {
  const s = localStorage.getItem(KEY_CONTENT_PREFIX + date);
  return s ? JSON.parse(s) : null;
};

export const saveDailyContent = (content: DailyContent) => {
  localStorage.setItem(KEY_CONTENT_PREFIX + content.date, JSON.stringify(content));
};

export const getAllHistory = (): DailyContent[] => {
  const history: DailyContent[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(KEY_CONTENT_PREFIX)) {
      const item = localStorage.getItem(key);
      if (item) {
        history.push(JSON.parse(item));
      }
    }
  }
  // Sort by date desc (newest first)
  return history.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};
