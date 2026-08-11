import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { Colors } from '../../../constants/Colors';
import { Theme } from '../../../constants/Theme';

export default function RangerHomeScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Ranger Command</Text>
          <Text style={styles.headerSubtitle}>Range Overview</Text>
        </View>

        <View style={styles.statsRow}>
          <View style={[styles.statCard, { borderLeftColor: Colors.errorBg }]}>
            <Text style={styles.statLabel}>Incident Reports</Text>
            <Text style={styles.statValue}>3</Text>
            <Text style={styles.statTrend}>Pending Review</Text>
          </View>
          <View style={[styles.statCard, { borderLeftColor: Colors.primary }]}>
            <Text style={styles.statLabel}>Work Proposals</Text>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statTrend}>Active</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>STAFF STATUS</Text>
        <View style={styles.alertCard}>
          <View style={[styles.alertIcon, { backgroundColor: Colors.primary + '20' }]}>
            <Icon name="account-group-outline" size={20} color={Colors.primary} />
          </View>
          <View style={styles.alertContent}>
            <Text style={styles.alertTitle}>24 Staff Active</Text>
            <Text style={styles.alertDesc}>Across 4 sub-beats currently on patrol.</Text>
          </View>
        </View>
        <View style={styles.alertCard}>
          <View style={[styles.alertIcon, { backgroundColor: Colors.warning + '20' }]}>
            <Icon name="clock-outline" size={20} color={Colors.warning} />
          </View>
          <View style={styles.alertContent}>
            <Text style={styles.alertTitle}>3 Leave Requests</Text>
            <Text style={styles.alertDesc}>Requires your approval.</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>QUICK ACTIONS</Text>
        <View style={styles.actionsGrid}>
          <TouchableOpacity style={styles.actionBtn}>
            <View style={[styles.actionIconContainer, { backgroundColor: Colors.surfaceLight }]}>
              <Icon name="clipboard-list-outline" size={24} color={Colors.primary} />
            </View>
            <Text style={styles.actionText}>Roster</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionBtn}>
            <View style={[styles.actionIconContainer, { backgroundColor: Colors.surfaceLight }]}>
              <Icon name="map-outline" size={24} color={Colors.primary} />
            </View>
            <Text style={styles.actionText}>Patrol Map</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn}>
            <View style={[styles.actionIconContainer, { backgroundColor: Colors.surfaceLight }]}>
              <Icon name="message-alert-outline" size={24} color={Colors.primary} />
            </View>
            <Text style={styles.actionText}>Dispatch</Text>
          </TouchableOpacity>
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

  actionsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-start' },
  actionBtn: { width: '25%', alignItems: 'center', marginBottom: Theme.spacing.m },
  actionIconContainer: { width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  actionText: { fontSize: Theme.typography.sizes.xs, fontWeight: '600', color: Colors.text, textAlign: 'center' },

  alertCard: { flexDirection: 'row', backgroundColor: Colors.white, padding: Theme.spacing.m, borderRadius: Theme.borderRadius.m, ...Theme.shadows.light, marginBottom: Theme.spacing.s, alignItems: 'center' },
  alertIcon: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginRight: Theme.spacing.m },
  alertContent: { flex: 1 },
  alertTitle: { fontSize: Theme.typography.sizes.m, fontWeight: 'bold', color: Colors.text },
  alertDesc: { fontSize: Theme.typography.sizes.s, color: Colors.placeholder, marginTop: 2 },
});
