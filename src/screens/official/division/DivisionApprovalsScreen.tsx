import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { Colors } from '../../../constants/Colors';
import { Theme } from '../../../constants/Theme';
import { Button } from '../../../components/ui/Button';

import { sboApi, LeaveRequest } from '../../../services/sboApi';

export default function DivisionApprovalsScreen() {
  const [requests, setRequests] = useState<LeaveRequest[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const data = await sboApi.getLeaveRequests();
      setRequests(data);
    } catch (error) {
      console.log('API Error fetching leave requests:', error);
      // Fallback data
      setRequests([
        { id: '1', applicant: 'Ramesh Kumar (Guard)', type: 'Sick Leave', dates: '12 Aug - 14 Aug', reason: 'Fever and cold', status: 'Pending' },
        { id: '2', applicant: 'Suresh Singh (Guard)', type: 'Casual Leave', dates: '15 Aug - 16 Aug', reason: 'Family function', status: 'Pending' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = (id: string | number) => {
    Alert.alert('Approve Leave', 'Are you sure you want to approve this leave request?', [
      { text: 'Cancel', style: 'cancel' },
      { 
        text: 'Approve', 
        style: 'default',
        onPress: async () => {
          try {
            await sboApi.approveLeave(id);
            setRequests(prev => prev.map(req => req.id === id ? { ...req, status: 'Approved' } : req));
          } catch (error) {
            console.log('API Error approving leave:', error);
            // Fallback local update
            setRequests(prev => prev.map(req => req.id === id ? { ...req, status: 'Approved' } : req));
            Alert.alert('Success (Offline)', 'Leave approved locally');
          }
        }
      }
    ]);
  };

  const handleReject = (id: string | number) => {
    Alert.alert('Reject Leave', 'Are you sure you want to reject this leave request?', [
      { text: 'Cancel', style: 'cancel' },
      { 
        text: 'Reject', 
        style: 'destructive',
        onPress: async () => {
          try {
            await sboApi.rejectLeave(id);
            setRequests(prev => prev.map(req => req.id === id ? { ...req, status: 'Rejected' } : req));
          } catch (error) {
            console.log('API Error rejecting leave:', error);
            // Fallback local update
            setRequests(prev => prev.map(req => req.id === id ? { ...req, status: 'Rejected' } : req));
            Alert.alert('Success (Offline)', 'Leave rejected locally');
          }
        }
      }
    ]);
  };

  const pendingCount = requests.filter(r => r.status === 'Pending').length;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Leave Approvals</Text>
        <Text style={styles.headerSubtitle}>{pendingCount} Pending Requests</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {loading ? (
          <ActivityIndicator size="large" color={Colors.primary} style={{ marginTop: 20 }} />
        ) : requests.length === 0 ? (
          <View style={styles.emptyState}>
            <Icon name="check-circle-outline" size={48} color={Colors.placeholder} />
            <Text style={styles.emptyText}>All caught up! No pending requests.</Text>
          </View>
        ) : (
          requests.map(req => (
          <View key={req.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{req.applicant.charAt(0)}</Text>
              </View>
              <View style={styles.headerInfo}>
                <Text style={styles.applicantName}>{req.applicant}</Text>
                <Text style={styles.leaveType}>{req.type}</Text>
              </View>
              <View style={[
                styles.statusBadge, 
                req.status === 'Approved' ? styles.badgeSuccess : 
                req.status === 'Rejected' ? styles.badgeDanger : 
                styles.badgePending
              ]}>
                <Text style={[
                  styles.statusText,
                  req.status === 'Approved' ? styles.textSuccess : 
                  req.status === 'Rejected' ? styles.textDanger : 
                  styles.textPending
                ]}>{req.status}</Text>
              </View>
            </View>

            <View style={styles.detailsBox}>
              <View style={styles.detailRow}>
                <Icon name="calendar" size={16} color={Colors.textSecondary} />
                <Text style={styles.detailText}>{req.dates}</Text>
              </View>
              <View style={styles.detailRow}>
                <Icon name="text" size={16} color={Colors.textSecondary} />
                <Text style={styles.detailText} numberOfLines={2}>{req.reason}</Text>
              </View>
            </View>

            {req.status === 'Pending' && (
              <View style={styles.actionRow}>
                <Button 
                  title="REJECT" 
                  variant="outline" 
                  size="small" 
                  style={styles.actionBtn} 
                  onPress={() => handleReject(req.id)}
                />
                <Button 
                  title="APPROVE" 
                  variant="primary" 
                  size="small" 
                  style={styles.actionBtn} 
                  onPress={() => handleApprove(req.id)}
                />
              </View>
            )}
          </View>
        )))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { 
    padding: Theme.spacing.l,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitle: { fontSize: Theme.typography.sizes.xl, fontWeight: 'bold', color: Colors.primaryDark },
  headerSubtitle: { fontSize: Theme.typography.sizes.s, color: Colors.textSecondary, marginTop: 2 },
  scroll: { padding: Theme.spacing.l, paddingBottom: 100 },
  
  card: {
    backgroundColor: Colors.white,
    borderRadius: Theme.borderRadius.m,
    padding: Theme.spacing.m,
    marginBottom: Theme.spacing.m,
    ...Theme.shadows.light,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.m,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.m,
  },
  avatarText: {
    fontSize: Theme.typography.sizes.l,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  headerInfo: {
    flex: 1,
  },
  applicantName: {
    fontSize: Theme.typography.sizes.m,
    fontWeight: 'bold',
    color: Colors.text,
  },
  leaveType: {
    fontSize: Theme.typography.sizes.s,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Theme.borderRadius.round,
  },
  badgePending: { backgroundColor: Colors.warning + '20' },
  badgeSuccess: { backgroundColor: Colors.success + '20' },
  badgeDanger: { backgroundColor: Colors.errorBg },
  statusText: { fontSize: Theme.typography.sizes.xs, fontWeight: 'bold' },
  textPending: { color: '#B45309' },
  textSuccess: { color: '#047857' },
  textDanger: { color: Colors.errorText },

  detailsBox: {
    backgroundColor: Colors.background,
    padding: Theme.spacing.s,
    borderRadius: Theme.borderRadius.s,
    marginBottom: Theme.spacing.m,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  detailText: {
    fontSize: Theme.typography.sizes.s,
    color: Colors.textSecondary,
    marginLeft: 8,
    flex: 1,
  },
  
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: Theme.spacing.m,
  },
  actionBtn: {
    minWidth: 100,
  },

  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },
  emptyText: {
    marginTop: Theme.spacing.m,
    fontSize: Theme.typography.sizes.m,
    color: Colors.placeholder,
  }
});
