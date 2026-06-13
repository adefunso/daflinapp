import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

interface TypographyProps extends TextProps {
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'bodySmall' | 'caption' | 'label';
  color?: 'primary' | 'secondary' | 'tertiary' | 'accent';
  weight?: 'regular' | 'medium' | 'semibold' | 'bold';
  align?: 'auto' | 'left' | 'right' | 'center' | 'justify';
}

export const Typography: React.FC<TypographyProps> = ({
  children,
  variant = 'body',
  color = 'primary',
  weight = 'regular',
  align = 'left',
  style,
  ...props
}) => {
  const { theme } = useTheme();

  const getColor = () => {
    switch (color) {
      case 'primary':
        return theme.text;
      case 'secondary':
        return theme.textSecondary;
      case 'tertiary':
        return theme.textTertiary;
      case 'accent':
        return theme.secondary;
      default:
        return theme.text;
    }
  };

  const getFontSize = () => {
    switch (variant) {
      case 'h1': return 40;
      case 'h2': return 32;
      case 'h3': return 24;
      case 'h4': return 20;
      case 'body': return 16;
      case 'bodySmall': return 14;
      case 'caption': return 12;
      case 'label': return 13;
      default: return 16;
    }
  };

  const getLineHeight = () => {
    switch (variant) {
      case 'h1': return 48;
      case 'h2': return 40;
      case 'h3': return 32;
      case 'h4': return 28;
      case 'body': return 24;
      case 'bodySmall': return 20;
      case 'caption': return 16;
      case 'label': return 18;
      default: return 24;
    }
  };

  const getFontWeight = () => {
    switch (weight) {
      case 'regular': return '400';
      case 'medium': return '500';
      case 'semibold': return '600';
      case 'bold': return '700';
      default: return '400';
    }
  };

  return (
    <Text
      style={[
        {
          color: getColor(),
          fontSize: getFontSize(),
          lineHeight: getLineHeight(),
          fontWeight: getFontWeight(),
          textAlign: align,
          letterSpacing: variant === 'h1' ? -1 : variant === 'h2' ? -0.5 : 0,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
};