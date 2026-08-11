import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { useAuth } from '../context/AuthContext';

// Screens
import LoginScreen from '../screens/auth/LoginScreen';
import PublicHomeScreen from '../screens/public/PublicHomeScreen';
import PublicProfileScreen from '../screens/public/PublicProfileScreen';
import SBODashboard from '../screens/official/sbo/SBODashboard';
import DivisionDashboard from '../screens/official/division/DivisionDashboard';
import RangerDashboard from '../screens/official/ranger/RangerDashboard';
import StaffDashboard from '../screens/official/staff/StaffDashboard';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Tourist Tab Navigator
function TouristNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#FBC02D',
        tabBarInactiveTintColor: '#748c94',
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopColor: '#FFF9C4',
        },
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={PublicHomeScreen} 
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="home-outline" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen 
        name="Profile" 
        component={PublicProfileScreen} 
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="account-outline" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  const { userRole } = useAuth();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {userRole === null ? (
        // Not logged in
        <Stack.Screen name="Login" component={LoginScreen} />
      ) : userRole === 'tourist' ? (
        // Logged in as Tourist
        <Stack.Screen name="TouristApp" component={TouristNavigator} />
      ) : userRole === 'sbo' ? (
        <Stack.Screen name="SBODashboard" component={SBODashboard} />
      ) : userRole === 'division' ? (
        <Stack.Screen name="DivisionDashboard" component={DivisionDashboard} />
      ) : userRole === 'ranger' ? (
        <Stack.Screen name="RangerDashboard" component={RangerDashboard} />
      ) : (
        <Stack.Screen name="StaffDashboard" component={StaffDashboard} />
      )}
    </Stack.Navigator>
  );
}
