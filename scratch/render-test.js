require('@babel/register')({
  presets: ['@babel/preset-typescript', ['@babel/preset-react', { runtime: 'automatic' }]]
});
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');

// Mock React Native components
jest = require('jest-mock');
const View = 'View';
const Text = 'Text';
const StyleSheet = { create: (s) => s };
const TouchableOpacity = 'TouchableOpacity';
const TextInput = 'TextInput';
const ScrollView = 'ScrollView';
const Platform = { OS: 'ios' };
const SafeAreaView = 'SafeAreaView';
const Icon = 'Icon';
const DateTimePicker = 'DateTimePicker';

require.cache[require.resolve('react-native')] = {
  exports: { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Platform }
};
require.cache[require.resolve('react-native-safe-area-context')] = {
  exports: { SafeAreaView }
};
require.cache[require.resolve('@expo/vector-icons/MaterialCommunityIcons')] = {
  exports: Icon
};
require.cache[require.resolve('@react-native-community/datetimepicker')] = {
  exports: DateTimePicker
};

try {
  const TasksScreen = require('../src/screens/official/TasksScreen').default;
  const element = React.createElement(TasksScreen);
  const html = renderToStaticMarkup(element);
  console.log("Rendered successfully!");
  // Check for text outside Text tags in HTML
  // This is a rough check, but react-dom will render text nodes
  console.log(html.substring(0, 500));
} catch (e) {
  console.error("Render error:", e);
}
