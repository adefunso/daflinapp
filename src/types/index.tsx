export interface Affirmation {
  id: string;
  text: string;
  category: string;
  author: string;
  gradient?: [string, string]; // For visual variety
}

export interface DailyAffirmationData {
  affirmation: Affirmation;
  date: string;
}

export interface NotificationSettings {
  enabled: boolean;
  time: {
    hour: number;
    minute: number;
  };
}

export interface Theme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  card: string;
  text: string;
  textSecondary: string;
  textTertiary: string;
  border: string;
  success: string;
  error: string;
  warning: string;
  overlay: string;
}

export type ThemeMode = 'light' | 'dark';

export type RootStackParamList = {
  Onboarding: undefined;
  Main: undefined;
  Terms: undefined;
  Privacy: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Explore: undefined;
  Saved: undefined;
  Profile: undefined;
};