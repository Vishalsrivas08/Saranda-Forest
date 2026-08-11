import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';

import SBOHomeScreen from './SBOHomeScreen';
import SBOTasksScreen from './SBOTasksScreen';
import SBOApprovalsScreen from './SBOApprovalsScreen';
import SBOProfileScreen from './SBOProfileScreen';

import { Colors } from '../../../constants/Colors';
import { Theme } from '../../../constants/Theme';

const Tab = createBottomTabNavigator();

export default function SBODashboard() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.placeholder,
        tabBarStyle: {
          backgroundColor: Colors.white,
          borderTopWidth: 0,
          elevation: 10,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          height: Platform.OS === 'ios' ? 85 : 65,
          paddingBottom: Platform.OS === 'ios' ? 25 : 10,
          paddingTop: 10,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
          marginTop: -5,
        }
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={SBOHomeScreen} 
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="home-outline" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen 
        name="Tasks" 
        component={SBOTasksScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="clipboard-check-outline" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen 
        name="Approvals" 
        component={SBOApprovalsScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="check-decagram-outline" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen 
        name="Profile" 
        component={SBOProfileScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="account-outline" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({});

