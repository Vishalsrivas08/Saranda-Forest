import React from 'react';
import { View, TextInput, Text, StyleSheet, TextInputProps, TouchableOpacity, ViewStyle } from 'react-native';
import { Colors } from '../../constants/Colors';
import { Theme } from '../../constants/Theme';

interface InputProps extends TextInputProps {
  label?: string;
  icon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onRightIconPress?: () => void;
  error?: string;
  containerStyle?: ViewStyle;
  variant?: 'light' | 'dark';
}

export const Input: React.FC<InputProps> = ({
  label,
  icon,
  rightIcon,
  onRightIconPress,
  error,
  containerStyle,
  variant = 'light',
  ...props
}) => {
  const isDark = variant === 'dark';
  
  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <Text style={[styles.label, isDark && styles.labelDark]}>
          {label}
        </Text>
      )}
      <View style={[
        styles.inputContainer,
        isDark ? styles.inputContainerDark : styles.inputContainerLight,
        error && styles.inputError
      ]}>
        {icon && <View style={styles.leftIcon}>{icon}</View>}
        <TextInput
          style={[
            styles.input,
            isDark ? styles.inputDark : styles.inputLight,
            !icon && { paddingLeft: Theme.spacing.m },
            !rightIcon && { paddingRight: Theme.spacing.m }
          ]}
          placeholderTextColor={Colors.placeholder}
          {...props}
        />
        {rightIcon && (
          <TouchableOpacity onPress={onRightIconPress} style={styles.rightIcon} disabled={!onRightIconPress}>
            {rightIcon}
          </TouchableOpacity>
        )}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Theme.spacing.m,
  },
  label: {
    fontSize: Theme.typography.sizes.s,
    color: Colors.primaryDark,
    marginBottom: Theme.spacing.s,
    fontWeight: '600',
  },
  labelDark: {
    color: Colors.authLabel,
    fontFamily: Theme.typography.fontFamily.mono,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Theme.borderRadius.m,
    height: 52,
  },
  inputContainerLight: {
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  inputContainerDark: {
    backgroundColor: Colors.white,
  },
  inputError: {
    borderColor: Colors.errorText,
    borderWidth: 1,
  },
  input: {
    flex: 1,
    height: '100%',
    fontSize: Theme.typography.sizes.l,
  },
  inputLight: {
    color: Colors.text,
  },
  inputDark: {
    color: Colors.authBackground,
  },
  leftIcon: {
    paddingLeft: Theme.spacing.m,
    paddingRight: Theme.spacing.s,
  },
  rightIcon: {
    paddingRight: Theme.spacing.m,
    paddingLeft: Theme.spacing.s,
  },
  errorText: {
    color: Colors.errorText,
    fontSize: Theme.typography.sizes.s,
    marginTop: Theme.spacing.xs,
  },
});
