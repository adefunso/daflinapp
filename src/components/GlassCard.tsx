import React from 'react';
import { View, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import Animated, { FadeInUp } from 'react-native-reanimated';

interface GlassCardProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  contentStyle?: ViewStyle;
  elevation?: 'low' | 'medium' | 'high';
  noPadding?: boolean;
  delay?: number;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  onPress,
  style,
  contentStyle,
  elevation = 'low',
  noPadding = false,
  delay = 0,
}) => {
  const { theme } = useTheme();

  const getElevation = () => {
    switch (elevation) {
      case 'low':
        return {
          shadowColor: theme.primary,
          shadowOpacity: 0.03,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: 2 },
          elevation: 2,
        };
      case 'medium':
        return {
          shadowColor: theme.primary,
          shadowOpacity: 0.05,
          shadowRadius: 16,
          shadowOffset: { width: 0, height: 4 },
          elevation: 4,
        };
      case 'high':
        return {
          shadowColor: theme.primary,
          shadowOpacity: 0.08,
          shadowRadius: 24,
          shadowOffset: { width: 0, height: 8 },
          elevation: 8,
        };
    }
  };

  const CardComponent = onPress ? TouchableOpacity : View;

  return (
    <Animated.View
      entering={FadeInUp.delay(delay).duration(600)}
    >
      <CardComponent
        onPress={onPress}
        activeOpacity={onPress ? 0.7 : 1}
        style={[
          styles.card,
          {
            backgroundColor: theme.card,
            borderRadius: 24,
            padding: noPadding ? 0 : 20,
            borderWidth: 1,
            borderColor: theme.border,
          },
          getElevation(),
          style,
        ]}
      >
        <View style={[styles.content, contentStyle]}>{children}</View>
      </CardComponent>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '100%',
  },
  content: {
    width: '100%',
  },
});