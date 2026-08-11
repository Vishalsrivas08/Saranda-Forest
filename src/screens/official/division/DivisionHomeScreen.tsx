import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { Colors } from '../../../constants/Colors';
import { Theme } from '../../../constants/Theme';

export default function DivisionHomeScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Division Command</Text>
          <Text style={styles.headerSubtitle}>Overview & Analytics</Text>
        </View>

        <View style={styles.statsRow}>
          <View style={[styles.statCard, { borderLeftColor: Colors.primary }]}>
            <Text style={styles.statLabel}>Active Patrols</Text>
            <Text style={styles.statValue}>14</Text>
            <Text style={styles.statTrend}>+2 from yesterday</Text>
          </View>
          <View style={[styles.statCard, { borderLeftColor: Colors.accent }]}>
            <Text style={styles.statLabel}>Staff on Leave</Text>
            <Text style={styles.statValue}>8</Text>
            <Text style={styles.statTrend}>Across all ranges</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={[styles.statCard, { borderLeftColor: Colors.warning, width: '100%' }]}>
            <Text style={styles.statLabel}>Today's Est. Revenue</Text>
            <Text style={styles.statValue}>₹ 45,200</Text>
            <Text style={styles.statTrend}>120 Tickets Sold</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>QUICK ACTIONS</Text>
        <View style={styles.actionsGrid}>
          <TouchableOpacity style={styles.actionBtn}>
            <View style={[styles.actionIconContainer, { backgroundColor: Colors.surfaceLight }]}>
              <Icon name="chart-bar" size={24} color={Colors.primary} />
            </View>
            <Text style={styles.actionText}>Metrics</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionBtn}>
            <View style={[styles.actionIconContainer, { backgroundColor: Colors.surfaceLight }]}>
              <Icon name="map-search-outline" size={24} color={Colors.primary} />
            </View>
            <Text style={styles.actionText}>Map</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn}>
            <View style={[styles.actionIconContainer, { backgroundColor: Colors.surfaceLight }]}>
              <Icon name="bullhorn-outline" size={24} color={Colors.primary} />
            </View>
            <Text style={styles.actionText}>Broadcast</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn}>
            <View style={[styles.actionIconContainer, { backgroundColor: Colors.surfaceLight }]}>
              <Icon name="file-document-multiple-outline" size={24} color={Colors.primary} />
            </View>
            <Text style={styles.actionText}>Logs</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>RECENT ALERTS</Text>
        <View style={styles.alertCard}>
          <View style={[styles.alertIcon, { backgroundColor: Colors.warning + '20' }]}>
            <Icon name="alert-outline" size={20} color={Colors.warning} />
          </View>
          <View style={styles.alertContent}>
            <Text style={styles.alertTitle}>Weather Warning</Text>
            <Text style={styles.alertDesc}>Heavy rain expected in North Range.</Text>
            <Text style={styles.alertTime}>2 hours ago</Text>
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
    marginHorizontal: 4,
    ...Theme.shadows.light
  },
  statLabel: { fontSize: Theme.typography.sizes.s, color: Colors.placeholder, fontWeight: '600' },
  statValue: { fontSize: Theme.typography.sizes.xxl, fontWeight: 'bold', color: Colors.primaryDark, marginVertical: 4 },
  statTrend: { fontSize: Theme.typography.sizes.xs, color: Colors.primaryLight },

  actionsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  actionBtn: { width: '23%', alignItems: 'center', marginBottom: Theme.spacing.m },
  actionIconContainer: { width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  actionText: { fontSize: Theme.typography.sizes.xs, fontWeight: '600', color: Colors.text, textAlign: 'center' },

  alertCard: { flexDirection: 'row', backgroundColor: Colors.white, padding: Theme.spacing.m, borderRadius: Theme.borderRadius.m, ...Theme.shadows.light, marginBottom: Theme.spacing.s },
  alertIcon: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginRight: Theme.spacing.m },
  alertContent: { flex: 1 },
  alertTitle: { fontSize: Theme.typography.sizes.m, fontWeight: 'bold', color: Colors.text },
  alertDesc: { fontSize: Theme.typography.sizes.s, color: Colors.placeholder, marginTop: 2 },
  alertTime: { fontSize: Theme.typography.sizes.xs, color: Colors.primaryLight, marginTop: 4 },
});
