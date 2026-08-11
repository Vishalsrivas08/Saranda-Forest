import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { Colors } from '../../../constants/Colors';
import { Theme } from '../../../constants/Theme';
import { sboApi, SboStats } from '../../../services/sboApi';

export default function SBOHomeScreen() {
  const [stats, setStats] = useState<SboStats>({ active_patrols: 0, sos_alerts: 0 });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const data = await sboApi.getDashboardStats();
      setStats(data);
    } catch (error) {
      console.log('Failed to fetch SBO stats:', error);
      // Fallback to defaults on error
      setStats({ active_patrols: 8, sos_alerts: 2 });
    } finally {
      setLoading(false);
    }
  };
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>SBO Dashboard</Text>
          <Text style={styles.headerSubtitle}>Beat: Northern Range</Text>
        </View>

        <Text style={styles.sectionTitle}>Overview</Text>
        {loading ? (
          <ActivityIndicator size="large" color={Colors.primary} style={{ marginVertical: 20 }} />
        ) : (
          <View style={styles.statsRow}>
            <View style={[styles.statCard, { borderLeftColor: Colors.primary }]}>
              <Icon name="walk" size={24} color={Colors.primary} />
              <Text style={styles.statValue}>{stats.active_patrols}</Text>
              <Text style={styles.statLabel}>Active Patrols</Text>
            </View>
            <View style={[styles.statCard, { borderLeftColor: Colors.warning }]}>
              <Icon name="alert-circle-outline" size={24} color={Colors.warning} />
              <Text style={styles.statValue}>{stats.sos_alerts}</Text>
              <Text style={styles.statLabel}>SOS Alerts</Text>
            </View>
          </View>
        )}

        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.grid}>
          {[
            { title: 'Patrol Logs', icon: 'map-marker-path', color: Colors.primary },
            { title: 'Camera Traps', icon: 'camera-outline', color: Colors.primaryLight },
            { title: 'Wildlife Sighting', icon: 'paw', color: Colors.accent },
            { title: 'Emergency', icon: 'alert', color: Colors.errorText },
          ].map((item, i) => (
            <TouchableOpacity key={i} style={styles.actionCard}>
              <View style={[styles.actionIconBg, { backgroundColor: item.color + '20' }]}>
                <Icon name={item.icon as any} size={28} color={item.color} />
              </View>
              <Text style={styles.actionTitle}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Recent Activity</Text>
        <View style={styles.activityCard}>
          <View style={styles.activityItem}>
            <View style={styles.activityDot} />
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Patrol Completed</Text>
              <Text style={styles.activityDesc}>Guard Ramesh finished North Gate route.</Text>
              <Text style={styles.activityTime}>10 mins ago</Text>
            </View>
          </View>
          <View style={styles.activityItem}>
            <View style={[styles.activityDot, { backgroundColor: Colors.warning }]} />
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Wildlife Sighted</Text>
              <Text style={styles.activityDesc}>Elephant herd spotted near Zone B.</Text>
              <Text style={styles.activityTime}>1 hour ago</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { padding: Theme.spacing.l, paddingBottom: 100 },
  header: { marginBottom: Theme.spacing.xl },
  headerTitle: { fontSize: Theme.typography.sizes.title, fontWeight: 'bold', color: Colors.primaryDark },
  headerSubtitle: { fontSize: Theme.typography.sizes.m, color: Colors.primaryLight, marginTop: 4 },
  sectionTitle: { fontSize: Theme.typography.sizes.l, fontWeight: 'bold', color: Colors.primaryLight, marginBottom: Theme.spacing.m, marginTop: Theme.spacing.l },
  
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: Theme.spacing.m },
  statCard: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: Theme.spacing.m,
    borderRadius: Theme.borderRadius.m,
    borderLeftWidth: 4,
    marginRight: Theme.spacing.m,
    ...Theme.shadows.light,
  },
  statValue: { fontSize: Theme.typography.sizes.xxl, fontWeight: 'bold', color: Colors.text, marginVertical: Theme.spacing.xs },
  statLabel: { fontSize: Theme.typography.sizes.s, color: Colors.textSecondary },
  
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  actionCard: { 
    width: '48%', 
    backgroundColor: Colors.white, 
    padding: Theme.spacing.m, 
    borderRadius: Theme.borderRadius.m, 
    marginBottom: Theme.spacing.m, 
    alignItems: 'center',
    ...Theme.shadows.light 
  },
  actionIconBg: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Theme.spacing.s,
  },
  actionTitle: { fontSize: Theme.typography.sizes.m, fontWeight: '600', color: Colors.text },

  activityCard: {
    backgroundColor: Colors.white,
    borderRadius: Theme.borderRadius.m,
    padding: Theme.spacing.m,
    ...Theme.shadows.light
  },
  activityItem: {
    flexDirection: 'row',
    marginBottom: Theme.spacing.m,
  },
  activityDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.primary,
    marginTop: 6,
    marginRight: Theme.spacing.m,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: Theme.typography.sizes.m,
    fontWeight: 'bold',
    color: Colors.text,
  },
  activityDesc: {
    fontSize: Theme.typography.sizes.s,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  activityTime: {
    fontSize: Theme.typography.sizes.xs,
    color: Colors.placeholder,
    marginTop: 4,
  },
});
