import { Platform, ViewStyle, TextStyle } from 'react-native';
import { Colors } from './Colors';

export const Theme = {
  spacing: {
    xs: 4,
    s: 8,
    m: 16,
    l: 24,
    xl: 32,
    xxl: 40,
  },
  borderRadius: {
    s: 4,
    m: 8,
    l: 12,
    xl: 24,
    round: 999,
  },
  typography: {
    fontFamily: {
      mono: Platform.OS === 'ios' ? 'Courier' : 'monospace',
      regular: 'System',
    },
    sizes: {
      xs: 11,
      s: 12,
      m: 14,
      l: 16,
      xl: 18,
      xxl: 24,
      title: 28,
      huge: 48,
    },
  },
  shadows: {
    light: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.05,
      shadowRadius: 10,
      elevation: 3,
    } as ViewStyle,
    medium: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 10,
      elevation: 4,
    } as ViewStyle,
  }
};
