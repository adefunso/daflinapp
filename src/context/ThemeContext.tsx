import React, { createContext, useState, useEffect, useContext } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Theme, ThemeMode } from '../types';

export const themes: Record<ThemeMode, Theme> = {
  light: {
    primary: '#0A2540',      // Stripe's deep navy
    secondary: '#635BFF',     // Stripe's purple
    accent: '#00D4FF',        // Bright cyan accent
    background: '#FFFFFF',
    surface: '#F6F9FC',       // Stripe's light gray
    card: '#FFFFFF',
    text: '#1A1F36',          // Almost black
    textSecondary: '#697386',  // Muted gray
    textTertiary: '#8792A2',   // Light gray
    border: '#E3E8EF',         // Subtle border
    success: '#0C8F5C',
    error: '#D44333',
    warning: '#F49342',
    overlay: 'rgba(10, 37, 64, 0.8)',
  },
  dark: {
    primary: '#80B5FF',       // Light blue for dark mode
    secondary: '#8892FF',      // Lighter purple
    accent: '#66E5FF',        // Bright cyan
    background: '#0F1423',     // Deep navy background
    surface: '#1A1F36',        // Slightly lighter
    card: '#1F2642',
    text: '#F7FAFC',
    textSecondary: '#A3ACB9',
    textTertiary: '#697386',
    border: '#2D3655',
    success: '#2ECC71',
    error: '#F16063',
    warning: '#F7B731',
    overlay: 'rgba(0, 0, 0, 0.8)',
  },
};

interface ThemeContextType {
  theme: Theme;
  isDarkMode: boolean;
  toggleTheme: () => Promise<void>;
  isLoading: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async (): Promise<void> => {
    try {
      const savedTheme = await AsyncStorage.getItem('theme');
      if (savedTheme !== null) {
        setIsDarkMode(savedTheme === 'dark');
      } else {
        setIsDarkMode(systemColorScheme === 'dark');
      }
    } catch (error) {
      console.error('Error loading theme:', error);
      setIsDarkMode(false);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleTheme = async (): Promise<void> => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    await AsyncStorage.setItem('theme', newTheme ? 'dark' : 'light');
  };

  const theme = isDarkMode ? themes.dark : themes.light;

  if (isLoading) {
    return null;
  }

  return (
    <ThemeContext.Provider value={{ theme, isDarkMode, toggleTheme, isLoading }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};