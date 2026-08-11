import React from 'react';
import { StyleSheet, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';

import DivisionHomeScreen from './DivisionHomeScreen';
import DivisionTasksScreen from './DivisionTasksScreen';
import DivisionApprovalsScreen from './DivisionApprovalsScreen';
import DivisionAssetsScreen from './DivisionAssetsScreen';
import DivisionProfileScreen from './DivisionProfileScreen';

import { Colors } from '../../../constants/Colors';

const Tab = createBottomTabNavigator();

export default function DivisionDashboard() {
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
        component={DivisionHomeScreen} 
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="home-outline" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen 
        name="Tasks" 
        component={DivisionTasksScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="check-circle-outline" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen 
        name="Approvals" 
        component={DivisionApprovalsScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="file-document-check-outline" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen 
        name="Assets" 
        component={DivisionAssetsScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="car-cog" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen 
        name="Profile" 
        component={DivisionProfileScreen}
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
