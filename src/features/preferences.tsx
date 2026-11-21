import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { translate, type Language, type TextKey } from '@/i18n/strings';
import { isDistrict } from '@/features/settings';

export type ThemePreference = 'dark' | 'light' | 'system';
export type TextSize = 'small' | 'normal' | 'large';
export type NotificationCategory = 'weather' | 'mandi' | 'schemes' | 'crops';
export type NotificationRecord = {
  id: string;
  category: NotificationCategory;
  title: string;
  dueAt: string;
  createdAt: string;
  read: boolean;
};

type NotificationPreferences = Record<NotificationCategory, boolean>;
type SavedPreferences = {
  language: Language;
  district: string;
  theme: ThemePreference;
  textSize: TextSize;
  displayName: string;
  preferredCrops: string[];
  notificationPreferences: NotificationPreferences;
};

export const preferenceDefaults: SavedPreferences = {
  language: 'hi',
  district: 'Karnal',
  theme: 'dark',
  textSize: 'normal',
  displayName: '',
  preferredCrops: ['wheat', 'paddy', 'mustard'],
  notificationPreferences: { weather: true, mandi: true, schemes: true, crops: true },
};

const notificationCategories: NotificationCategory[] = ['weather', 'mandi', 'schemes', 'crops'];
const cropOptions = ['wheat', 'paddy', 'mustard'];

function isNotificationRecord(value: unknown): value is NotificationRecord {
  if (!value || typeof value !== 'object') return false;
  const item = value as Record<string, unknown>;
  return typeof item['id'] === 'string'
    && notificationCategories.includes(item['category'] as NotificationCategory)
    && typeof item['title'] === 'string'
    && typeof item['dueAt'] === 'string'
    && typeof item['createdAt'] === 'string'
    && typeof item['read'] === 'boolean';
}

export function restorePreferences(value: unknown): { preferences: SavedPreferences; notifications: NotificationRecord[] } {
  const saved = value && typeof value === 'object' ? value as Record<string, unknown> : {};
  const savedCategories = saved['notificationPreferences'] && typeof saved['notificationPreferences'] === 'object'
    ? saved['notificationPreferences'] as Partial<NotificationPreferences>
    : {};
  const preferredCrops = Array.isArray(saved['preferredCrops'])
    ? saved['preferredCrops'].filter((crop): crop is string => typeof crop === 'string' && cropOptions.includes(crop))
    : preferenceDefaults.preferredCrops;

  return {
    preferences: {
      language: saved['language'] === 'en' ? 'en' : 'hi',
      district: isDistrict(saved['district']) ? saved['district'] : preferenceDefaults.district,
      theme: saved['theme'] === 'light' || saved['theme'] === 'system' ? saved['theme'] : 'dark',
      textSize: saved['textSize'] === 'small' || saved['textSize'] === 'large' ? saved['textSize'] : 'normal',
      displayName: typeof saved['displayName'] === 'string' ? saved['displayName'].slice(0, 60) : '',
      preferredCrops,
      notificationPreferences: {
        weather: typeof savedCategories.weather === 'boolean' ? savedCategories.weather : true,
        mandi: typeof savedCategories.mandi === 'boolean' ? savedCategories.mandi : true,
        schemes: typeof savedCategories.schemes === 'boolean' ? savedCategories.schemes : true,
        crops: typeof savedCategories.crops === 'boolean' ? savedCategories.crops : true,
      },
    },
    notifications: Array.isArray(saved['notifications']) ? saved['notifications'].filter(isNotificationRecord) : [],
  };
}

type PreferencesContextValue = SavedPreferences & {
  notifications: NotificationRecord[];
  unreadCount: number;
  notificationPermission: 'default' | 'granted' | 'denied' | 'unsupported';
  setLanguage: (value: Language) => void;
  setDistrict: (value: string) => void;
  setTheme: (value: ThemePreference) => void;
  setTextSize: (value: TextSize) => void;
  setDisplayName: (value: string) => void;
  togglePreferredCrop: (crop: string) => void;
  setNotificationPreference: (category: NotificationCategory, enabled: boolean) => void;
  addLocalReminder: (title: string, dueAt: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  clearNotifications: () => void;
  requestNotificationPermission: () => Promise<void>;
  t: (key: TextKey) => string;
};

const defaultContext: PreferencesContextValue = {
  ...preferenceDefaults,
  notifications: [],
  unreadCount: 0,
  notificationPermission: 'unsupported',
  setLanguage: () => {},
  setDistrict: () => {},
  setTheme: () => {},
  setTextSize: () => {},
  setDisplayName: () => {},
  togglePreferredCrop: () => {},
  setNotificationPreference: () => {},
  addLocalReminder: () => {},
  markNotificationRead: () => {},
  markAllNotificationsRead: () => {},
  clearNotifications: () => {},
  requestNotificationPermission: async () => {},
  t: (key) => translate('hi', key),
};

const PreferencesContext = createContext<PreferencesContextValue>(defaultContext);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState(preferenceDefaults);
  const [notifications, setNotifications] = useState<NotificationRecord[]>([]);
  const [notificationPermission, setNotificationPermission] = useState<PreferencesContextValue['notificationPermission']>('unsupported');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = restorePreferences(JSON.parse(localStorage.getItem('fasalone-preferences') ?? 'null'));
      setPreferences(saved.preferences);
      setNotifications(saved.notifications);
    } catch {
      setPreferences(preferenceDefaults);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const root = document.documentElement;
    root.lang = preferences.language;
    root.dataset['theme'] = preferences.theme;
    root.dataset['textSize'] = preferences.textSize;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const applyResolvedTheme = () => root.classList.toggle('dark', preferences.theme === 'dark' || (preferences.theme === 'system' && media.matches));
    applyResolvedTheme();
    media.addEventListener('change', applyResolvedTheme);
    try {
      localStorage.setItem('fasalone-preferences', JSON.stringify({ ...preferences, notifications }));
    } catch {
      // Preferences remain available for the current session when storage is unavailable.
    }
    return () => media.removeEventListener('change', applyResolvedTheme);
  }, [preferences, notifications, ready]);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) setNotificationPermission(window.Notification.permission);
  }, []);

  const setField = <Key extends keyof SavedPreferences>(key: Key, value: SavedPreferences[Key]) => {
    setPreferences((current) => ({ ...current, [key]: value }));
  };
  const togglePreferredCrop = (crop: string) => {
    if (!cropOptions.includes(crop)) return;
    setPreferences((current) => ({
      ...current,
      preferredCrops: current.preferredCrops.includes(crop)
        ? current.preferredCrops.filter((item) => item !== crop)
        : [...current.preferredCrops, crop],
    }));
  };
  const setNotificationPreference = (category: NotificationCategory, enabled: boolean) => {
    setPreferences((current) => ({ ...current, notificationPreferences: { ...current.notificationPreferences, [category]: enabled } }));
  };
  const addLocalReminder = (title: string, dueAt: string) => {
    const trimmed = title.trim();
    if (!trimmed) return;
    setNotifications((current) => [{ id: Date.now().toString(36), category: 'crops', title: trimmed, dueAt, createdAt: new Date().toISOString(), read: false }, ...current]);
  };
  const requestNotificationPermission = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setNotificationPermission('unsupported');
      return;
    }
    setNotificationPermission(await window.Notification.requestPermission());
  };

  const value: PreferencesContextValue = {
    ...preferences,
    notifications,
    unreadCount: notifications.filter((item) => !item.read).length,
    notificationPermission,
    setLanguage: (language) => setField('language', language),
    setDistrict: (district) => { if (isDistrict(district)) setField('district', district); },
    setTheme: (theme) => setField('theme', theme),
    setTextSize: (size) => setField('textSize', size),
    setDisplayName: (name) => setField('displayName', name.slice(0, 60)),
    togglePreferredCrop,
    setNotificationPreference,
    addLocalReminder,
    markNotificationRead: (id) => setNotifications((current) => current.map((item) => item.id === id ? { ...item, read: true } : item)),
    markAllNotificationsRead: () => setNotifications((current) => current.map((item) => ({ ...item, read: true }))),
    clearNotifications: () => setNotifications([]),
    requestNotificationPermission,
    t: (key) => translate(preferences.language, key),
  };

  return (
    <PreferencesContext.Provider value={value}>
      {ready ? children : <div className="app-shell"><div className="page-content"><div className="skeleton" /></div></div>}
    </PreferencesContext.Provider>
  );
}

export const usePreferences = () => useContext(PreferencesContext);