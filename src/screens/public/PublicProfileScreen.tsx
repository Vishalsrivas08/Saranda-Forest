import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';

export default function PublicProfileScreen() {
  const { logout } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Profile</Text>
      </View>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Icon name="account" size={40} color="#FFF" />
        </View>
        <Text style={styles.name}>Tourist Explorer</Text>
        <Text style={styles.email}>tourist@example.com</Text>
      </View>

      <View style={styles.section}>
        <TouchableOpacity style={styles.menuItem}>
          <Icon name="ticket-confirmation-outline" size={24} color="#1B5E20" />
          <Text style={styles.menuText}>My Bookings</Text>
          <Icon name="chevron-right" size={24} color="#C4C4C4" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Icon name="heart-outline" size={24} color="#1B5E20" />
          <Text style={styles.menuText}>Wishlist</Text>
          <Icon name="chevron-right" size={24} color="#C4C4C4" />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.menuItem, styles.logoutItem]} onPress={logout}>
          <Icon name="logout" size={24} color="#E63946" />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F8E9' },
  header: { padding: 20, paddingBottom: 10 },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#1B5E20' },
  profileCard: { alignItems: 'center', marginVertical: 24 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#FBC02D', justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  name: { fontSize: 20, fontWeight: 'bold', color: '#1B5E20' },
  email: { fontSize: 14, color: '#2D6A4F', marginTop: 4 },
  section: { backgroundColor: '#FFF', borderRadius: 12, marginHorizontal: 20, padding: 8, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  menuText: { flex: 1, marginLeft: 16, fontSize: 16, color: '#1B5E20' },
  logoutItem: { borderBottomWidth: 0, marginTop: 8 },
  logoutText: { flex: 1, marginLeft: 16, fontSize: 16, color: '#E63946', fontWeight: 'bold' },
});
