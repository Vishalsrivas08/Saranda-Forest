import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';

export default function PublicHomeScreen() {
  const { logout } = useAuth();

  const features: { title: string; icon: React.ComponentProps<typeof Icon>['name']; color: string }[] = [
    { title: 'Book Safari', icon: 'jeepney', color: '#E29578' },
    { title: 'Book Stay', icon: 'home-group', color: '#83C5BE' },
    { title: 'Trekking', icon: 'hiking', color: '#FFDDD2' },
    { title: 'Gate Pass', icon: 'ticket', color: '#006D77' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Explore Saranda</Text>
          <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
            <Icon name="logout" size={24} color="#1B5E20" />
          </TouchableOpacity>
        </View>

        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>Welcome to the Wild Heart of Jharkhand</Text>
        </View>

        <Text style={styles.sectionTitle}>Eco-Tourism</Text>
        <View style={styles.grid}>
          {features.map((feature, i) => (
            <TouchableOpacity key={i} style={[styles.card, { borderTopColor: feature.color, borderTopWidth: 4 }]}>
              <Icon name={feature.icon} size={32} color={feature.color} />
              <Text style={styles.cardTitle}>{feature.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F8E9' },
  scroll: { padding: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#1B5E20' },
  logoutBtn: { padding: 8, backgroundColor: '#FFF9C4', borderRadius: 20 },
  heroCard: { backgroundColor: '#FBC02D', padding: 24, borderRadius: 16, marginBottom: 24 },
  heroTitle: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#2D6A4F', marginBottom: 16 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: { width: '48%', backgroundColor: '#FFF', padding: 20, borderRadius: 12, marginBottom: 16, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  cardTitle: { marginTop: 12, fontSize: 16, fontWeight: '600', color: '#1B5E20' },
});
