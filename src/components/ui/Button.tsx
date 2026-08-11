import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, TouchableOpacityProps, ViewStyle, TextStyle } from 'react-native';
import { Colors } from '../../constants/Colors';
import { Theme } from '../../constants/Theme';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  variant = 'primary',
  size = 'medium',
  loading = false,
  icon,
  style,
  textStyle,
  disabled,
  ...props
}) => {
  const getBackgroundColor = () => {
    if (disabled) return Colors.placeholder;
    switch (variant) {
      case 'primary': return Colors.primary;
      case 'secondary': return Colors.authPrimary;
      case 'outline': return 'transparent';
      case 'danger': return Colors.errorBg;
      default: return Colors.primary;
    }
  };

  const getTextColor = () => {
    if (disabled) return Colors.white;
    switch (variant) {
      case 'primary': return Colors.white;
      case 'secondary': return Colors.authBackground;
      case 'outline': return Colors.primary;
      case 'danger': return Colors.errorText;
      default: return Colors.white;
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        styles[size],
        { backgroundColor: getBackgroundColor() },
        variant === 'outline' && styles.outline,
        style,
      ]}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} size="small" />
      ) : (
        <>
          {icon && icon}
          <Text
            style={[
              styles.text,
              styles[`text_${size}`],
              { color: getTextColor(), marginLeft: icon ? Theme.spacing.s : 0 },
              textStyle,
            ]}
          >
            {title}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Theme.borderRadius.m,
  },
  small: {
    height: 36,
    paddingHorizontal: Theme.spacing.m,
  },
  medium: {
    height: 48,
    paddingHorizontal: Theme.spacing.l,
  },
  large: {
    height: 56,
    paddingHorizontal: Theme.spacing.xl,
  },
  outline: {
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  text: {
    fontWeight: '600',
    fontFamily: Theme.typography.fontFamily.mono,
    letterSpacing: 1,
  },
  text_small: {
    fontSize: Theme.typography.sizes.s,
  },
  text_medium: {
    fontSize: Theme.typography.sizes.m,
  },
  text_large: {
    fontSize: Theme.typography.sizes.l,
  },
});
