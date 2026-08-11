import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import GateLogsScreen from './GateLogsScreen';
import TasksScreen from './TasksScreen';
import ProfileScreen from './ProfileScreen';
import RosterScreen from './RosterScreen';
import ScannerScreen from './ScannerScreen';
import { useAuth } from '../../../context/AuthContext';

const Tab = createBottomTabNavigator();

const PlaceholderScreen = ({ name }: { name: string }) => {
  const { logout } = useAuth();
  return (
    <View style={{ flex: 1, backgroundColor: '#F9FAFB', justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20, color: '#1A1C1E', marginBottom: 20 }}>{name} Screen</Text>
      {name === 'Profile' && (
        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default function StaffDashboard() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#FBC02D',
        tabBarInactiveTintColor: '#748c94',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 0,
          elevation: 10,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          height: 85,
          paddingBottom: 25,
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
        name="Logs" 
        component={GateLogsScreen} 
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="format-list-bulleted" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen 
        name="Tasks" 
        component={TasksScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="checkbox-marked-outline" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen 
        name="Scanner" 
        component={ScannerScreen}
        options={{
          tabBarLabel: () => null,
          tabBarIcon: ({ color }) => (
            <View style={styles.scanButton}>
              <Icon name="scan-helper" size={32} color="#FFF" />
            </View>
          ),
        }}
      />
      <Tab.Screen 
        name="Roster" 
        component={RosterScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="calendar-month-outline" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="account-outline" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  scanButton: {
    width: 64,
    height: 64,
    backgroundColor: '#FBC02D',
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#FBC02D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  logoutBtn: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  logoutText: {
    color: '#FFF',
    fontWeight: 'bold',
  }
});
