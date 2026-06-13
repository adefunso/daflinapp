import AsyncStorage from '@react-native-async-storage/async-storage';
import { Affirmation, NotificationSettings, DailyAffirmationData } from '../types';

const STORAGE_KEYS = {
  FAVORITES: 'daflin_favorites',
  ONBOARDING_COMPLETED: 'daflin_onboarding_completed',
  DAILY_AFFIRMATION: 'daflin_daily_affirmation',
  NOTIFICATIONS_ENABLED: 'daflin_notifications_enabled',
  NOTIFICATION_TIME: 'daflin_notification_time',
  THEME: 'theme',
} as const;

export const storage = {
  // Favorites
  getFavorites: async (): Promise<Affirmation[]> => {
    try {
      const favorites = await AsyncStorage.getItem(STORAGE_KEYS.FAVORITES);
      return favorites ? JSON.parse(favorites) : [];
    } catch (error) {
      console.error('Error getting favorites:', error);
      return [];
    }
  },

  addFavorite: async (affirmation: Affirmation): Promise<Affirmation[]> => {
    try {
      const favorites = await storage.getFavorites();
      const exists = favorites.some(fav => fav.id === affirmation.id);
      if (!exists) {
        const updatedFavorites = [...favorites, affirmation];
        await AsyncStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(updatedFavorites));
        return updatedFavorites;
      }
      return favorites;
    } catch (error) {
      console.error('Error adding favorite:', error);
      return [];
    }
  },

  removeFavorite: async (affirmationId: string): Promise<Affirmation[]> => {
    try {
      const favorites = await storage.getFavorites();
      const updatedFavorites = favorites.filter(fav => fav.id !== affirmationId);
      await AsyncStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(updatedFavorites));
      return updatedFavorites;
    } catch (error) {
      console.error('Error removing favorite:', error);
      return [];
    }
  },

  // Daily Affirmation
  getDailyAffirmation: async (): Promise<DailyAffirmationData | null> => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.DAILY_AFFIRMATION);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting daily affirmation:', error);
      return null;
    }
  },

  setDailyAffirmation: async (affirmation: Affirmation): Promise<void> => {
    try {
      const data: DailyAffirmationData = {
        affirmation,
        date: new Date().toDateString(),
      };
      await AsyncStorage.setItem(STORAGE_KEYS.DAILY_AFFIRMATION, JSON.stringify(data));
    } catch (error) {
      console.error('Error setting daily affirmation:', error);
    }
  },

  // Onboarding
  setOnboardingCompleted: async (): Promise<void> => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.ONBOARDING_COMPLETED, 'true');
    } catch (error) {
      console.error('Error setting onboarding:', error);
    }
  },

  isOnboardingCompleted: async (): Promise<boolean> => {
    try {
      const value = await AsyncStorage.getItem(STORAGE_KEYS.ONBOARDING_COMPLETED);
      return value === 'true';
    } catch (error) {
      console.error('Error checking onboarding:', error);
      return false;
    }
  },

  // Notifications
  getNotificationSettings: async (): Promise<NotificationSettings> => {
    try {
      const enabled = await AsyncStorage.getItem(STORAGE_KEYS.NOTIFICATIONS_ENABLED);
      const time = await AsyncStorage.getItem(STORAGE_KEYS.NOTIFICATION_TIME);
      return {
        enabled: enabled === 'true',
        time: time ? JSON.parse(time) : { hour: 9, minute: 0 },
      };
    } catch (error) {
      console.error('Error getting notification settings:', error);
      return { enabled: false, time: { hour: 9, minute: 0 } };
    }
  },

  setNotificationSettings: async (settings: NotificationSettings): Promise<void> => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.NOTIFICATIONS_ENABLED, String(settings.enabled));
      await AsyncStorage.setItem(STORAGE_KEYS.NOTIFICATION_TIME, JSON.stringify(settings.time));
    } catch (error) {
      console.error('Error setting notification settings:', error);
    }
  },

  // Theme
  getTheme: async (): Promise<string | null> => {
    try {
      return await AsyncStorage.getItem(STORAGE_KEYS.THEME);
    } catch (error) {
      console.error('Error getting theme:', error);
      return null;
    }
  },

  setTheme: async (theme: string): Promise<void> => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch (error) {
      console.error('Error setting theme:', error);
    }
  },

  // Clear all data
  clearAllData: async (): Promise<boolean> => {
    try {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.FAVORITES,
        STORAGE_KEYS.NOTIFICATIONS_ENABLED,
        STORAGE_KEYS.NOTIFICATION_TIME,
        STORAGE_KEYS.DAILY_AFFIRMATION,
      ]);
      return true;
    } catch (error) {
      console.error('Error clearing data:', error);
      return false;
    }
  },
};