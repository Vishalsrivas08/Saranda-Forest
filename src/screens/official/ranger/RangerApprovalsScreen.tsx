import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { Colors } from '../../../constants/Colors';
import { Theme } from '../../../constants/Theme';

export default function RangerApprovalsScreen() {
  const [requests, setRequests] = useState([
    { id: 1, name: 'Sanjay Kumar (SBO)', type: 'Leave Request', date: 'Aug 15 - Aug 18', reason: 'Family event', status: 'Pending' },
    { id: 2, name: 'Ramesh Singh (Guard)', type: 'Leave Request', date: 'Aug 10', reason: 'Medical appointment', status: 'Pending' },
  ]);

  const handleAction = (id: number, action: 'Approved' | 'Rejected') => {
    setRequests(prev => prev.filter(req => req.id !== id));
    Alert.alert(action, `Request has been ${action.toLowerCase()}.`);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Pending Approvals</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {requests.length === 0 ? (
          <View style={styles.emptyState}>
            <Icon name="check-all" size={48} color={Colors.placeholder} />
            <Text style={styles.emptyText}>All caught up!</Text>
          </View>
        ) : (
          requests.map(req => (
            <View key={req.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <View>
                  <Text style={styles.reqName}>{req.name}</Text>
                  <Text style={styles.reqType}>{req.type} • {req.date}</Text>
                </View>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{req.status}</Text>
                </View>
              </View>
              
              <Text style={styles.reqReason}>Reason: {req.reason}</Text>
              
              <View style={styles.actionRow}>
                <TouchableOpacity style={[styles.btn, styles.rejectBtn]} onPress={() => handleAction(req.id, 'Rejected')}>
                  <Text style={styles.rejectBtnText}>Reject</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.btn, styles.approveBtn]} onPress={() => handleAction(req.id, 'Approved')}>
                  <Text style={styles.approveBtnText}>Approve</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { padding: Theme.spacing.l, paddingBottom: Theme.spacing.m },
  title: { fontSize: Theme.typography.sizes.title, fontWeight: 'bold', color: Colors.primaryDark },
  scroll: { padding: Theme.spacing.l, paddingBottom: 100 },
  card: { backgroundColor: Colors.white, borderRadius: Theme.borderRadius.l, padding: Theme.spacing.l, marginBottom: Theme.spacing.m, ...Theme.shadows.light },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: Theme.spacing.m },
  reqName: { fontSize: Theme.typography.sizes.m, fontWeight: 'bold', color: Colors.text, marginBottom: 4 },
  reqType: { fontSize: Theme.typography.sizes.s, color: Colors.primaryLight, fontWeight: '600' },
  badge: { backgroundColor: Colors.warning + '20', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  badgeText: { fontSize: Theme.typography.sizes.xs, color: Colors.warning, fontWeight: 'bold' },
  reqReason: { fontSize: Theme.typography.sizes.s, color: Colors.placeholder, marginBottom: Theme.spacing.l },
  actionRow: { flexDirection: 'row', justifyContent: 'flex-end', gap: Theme.spacing.s },
  btn: { paddingHorizontal: Theme.spacing.xl, paddingVertical: 10, borderRadius: Theme.borderRadius.m },
  rejectBtn: { backgroundColor: Colors.errorBg },
  rejectBtnText: { color: Colors.errorText, fontWeight: '600' },
  approveBtn: { backgroundColor: Colors.primary },
  approveBtnText: { color: Colors.white, fontWeight: '600' },
  emptyState: { alignItems: 'center', justifyContent: 'center', paddingVertical: 60 },
  emptyText: { fontSize: Theme.typography.sizes.l, color: Colors.placeholder, marginTop: Theme.spacing.m, fontWeight: '600' }
});
