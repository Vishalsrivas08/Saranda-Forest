import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { Colors } from '../../../constants/Colors';
import { Theme } from '../../../constants/Theme';

export default function DivisionReportsScreen() {
  const [activeTab, setActiveTab] = useState<'Proposals' | 'Revenue'>('Proposals');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Division Reports</Text>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'Proposals' && styles.activeTab]}
          onPress={() => setActiveTab('Proposals')}
        >
          <Text style={[styles.tabText, activeTab === 'Proposals' && styles.activeTabText]}>Major Proposals</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'Revenue' && styles.activeTab]}
          onPress={() => setActiveTab('Revenue')}
        >
          <Text style={[styles.tabText, activeTab === 'Revenue' && styles.activeTabText]}>Revenue Analytics</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {activeTab === 'Proposals' ? (
          <View>
            {[1, 2, 3].map((item) => (
              <View key={item} style={styles.card}>
                <View style={styles.cardHeader}>
                  <Text style={styles.cardTitle}>Infrastructure Repair #{item}</Text>
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>Pending</Text>
                  </View>
                </View>
                <Text style={styles.cardDesc}>Requesting funds for repairing the main tourist path in South Range.</Text>
                <Text style={styles.cardMeta}>Submitted by Ranger - 2 days ago</Text>
                <View style={styles.actionRow}>
                  <TouchableOpacity style={[styles.btn, styles.rejectBtn]}>
                    <Text style={styles.rejectBtnText}>Reject</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={[styles.btn, styles.approveBtn]}>
                    <Text style={styles.approveBtnText}>Approve</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View>
            <View style={styles.revenueCard}>
              <Text style={styles.revenueTitle}>Total Monthly Revenue</Text>
              <Text style={styles.revenueAmount}>₹ 12,45,000</Text>
              <Text style={styles.revenueSubtitle}>+15% compared to last month</Text>
            </View>
            <Text style={styles.sectionTitle}>REVENUE BREAKDOWN</Text>
            <View style={styles.card}>
              <View style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>Online Ticket Sales</Text>
                <Text style={styles.breakdownValue}>₹ 8,20,000</Text>
              </View>
              <View style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>On-Site Ticket Sales</Text>
                <Text style={styles.breakdownValue}>₹ 3,15,000</Text>
              </View>
              <View style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>Donations</Text>
                <Text style={styles.breakdownValue}>₹ 1,10,000</Text>
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { padding: Theme.spacing.l, paddingBottom: Theme.spacing.s },
  title: { fontSize: Theme.typography.sizes.title, fontWeight: 'bold', color: Colors.primaryDark },
  tabContainer: { flexDirection: 'row', paddingHorizontal: Theme.spacing.l, marginBottom: Theme.spacing.m },
  tab: { flex: 1, paddingVertical: Theme.spacing.m, alignItems: 'center', borderBottomWidth: 2, borderBottomColor: 'transparent' },
  activeTab: { borderBottomColor: Colors.primary },
  tabText: { fontSize: Theme.typography.sizes.m, fontWeight: '600', color: Colors.placeholder },
  activeTabText: { color: Colors.primary },
  scroll: { padding: Theme.spacing.l, paddingBottom: 100 },
  card: { backgroundColor: Colors.white, borderRadius: Theme.borderRadius.l, padding: Theme.spacing.m, marginBottom: Theme.spacing.m, ...Theme.shadows.light },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Theme.spacing.s },
  cardTitle: { fontSize: Theme.typography.sizes.m, fontWeight: 'bold', color: Colors.text, flex: 1 },
  badge: { backgroundColor: Colors.warning + '20', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  badgeText: { fontSize: Theme.typography.sizes.xs, color: Colors.warning, fontWeight: 'bold' },
  cardDesc: { fontSize: Theme.typography.sizes.s, color: Colors.placeholder, marginBottom: Theme.spacing.m },
  cardMeta: { fontSize: Theme.typography.sizes.xs, color: Colors.primaryLight, marginBottom: Theme.spacing.m },
  actionRow: { flexDirection: 'row', justifyContent: 'flex-end', gap: Theme.spacing.s },
  btn: { paddingHorizontal: Theme.spacing.l, paddingVertical: Theme.spacing.s, borderRadius: Theme.borderRadius.s },
  rejectBtn: { backgroundColor: Colors.errorBg },
  rejectBtnText: { color: Colors.errorText, fontWeight: '600' },
  approveBtn: { backgroundColor: Colors.primary },
  approveBtnText: { color: Colors.white, fontWeight: '600' },

  revenueCard: { backgroundColor: Colors.primary, borderRadius: Theme.borderRadius.l, padding: Theme.spacing.l, marginBottom: Theme.spacing.l, alignItems: 'center', ...Theme.shadows.medium },
  revenueTitle: { color: Colors.white, fontSize: Theme.typography.sizes.m, opacity: 0.9, marginBottom: 8 },
  revenueAmount: { color: Colors.white, fontSize: 32, fontWeight: 'bold', marginBottom: 8 },
  revenueSubtitle: { color: Colors.white, fontSize: Theme.typography.sizes.s, opacity: 0.8 },
  sectionTitle: { fontSize: Theme.typography.sizes.s, fontWeight: 'bold', color: Colors.primaryLight, letterSpacing: 1, marginBottom: Theme.spacing.m, marginLeft: 4 },
  breakdownRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: Theme.spacing.s, borderBottomWidth: 1, borderBottomColor: Colors.border },
  breakdownLabel: { fontSize: Theme.typography.sizes.m, color: Colors.text },
  breakdownValue: { fontSize: Theme.typography.sizes.m, fontWeight: 'bold', color: Colors.primaryDark },
});
