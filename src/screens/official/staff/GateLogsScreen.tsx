import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform, ActivityIndicator, Alert, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { gateGuardApi, VisitorLog } from '../../../services/gateGuardApi';

export default function GateLogsScreen() {
  const [activeTab, setActiveTab] = useState('Pending Arrivals');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [logs, setLogs] = useState<VisitorLog[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedLog, setSelectedLog] = useState<VisitorLog | null>(null);

  // Fetch logs whenever tab, date, or filter changes
  useEffect(() => {
    fetchLogs();
  }, [activeTab, date, activeFilters]);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const formattedDate = date.toISOString().split('T')[0];
      const apiTab = activeTab === 'Pending Arrivals' ? 'today' : 'past';
      const category = activeFilters.length > 0 ? activeFilters[0].toLowerCase() : undefined;
      
      const response = await gateGuardApi.getLogs({
        date: formattedDate,
        tab: apiTab,
        category: category
      });
      
      setLogs(response.data || []);
    } catch (error) {
      console.log('Failed to fetch logs:', error);
      // Fail silently and empty list since backend might not be up
      setLogs([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Gate Logs</Text>
          <Text style={styles.subtitle}>Manage entries & exits</Text>
        </View>
        <TouchableOpacity style={styles.dateBtn} onPress={() => setShowDatePicker(true)}>
          <Icon name="calendar-outline" size={16} color="#FBC02D" />
          <Text style={styles.dateText}>
            {date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Segmented Control */}
      <View style={styles.segmentContainer}>
        {['Pending Arrivals', 'Activity Log'].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.segmentBtn, activeTab === tab && styles.segmentBtnActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.segmentText, activeTab === tab && styles.segmentTextActive]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Filters */}
      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterContainer}>
          {['Stay', 'Gatepass', 'Trek', 'Safari'].map((filter) => {
            const isActive = activeFilters.includes(filter);
            return (
              <TouchableOpacity 
                key={filter} 
                style={[styles.filterChip, isActive && styles.filterChipActive]}
                onPress={() => {
                  if (isActive) {
                    setActiveFilters([]);
                  } else {
                    setActiveFilters([filter]);
                  }
                }}
              >
                <Text style={[styles.filterText, isActive && styles.filterTextActive]}>{filter}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Logs List */}
      <ScrollView contentContainerStyle={styles.listContainer}>
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#FBC02D" />
            <Text style={styles.loadingText}>Fetching logs...</Text>
          </View>
        ) : logs.length > 0 ? (
          logs.map(log => (
            <TouchableOpacity key={log.id} style={styles.logCard} onPress={() => setSelectedLog(log)}>
              <View style={styles.logHeader}>
                <Text style={styles.logType}>{log.category.toUpperCase()}</Text>
                <Text style={styles.logTime}>{log.booking_time}</Text>
              </View>
              <Text style={styles.logDetails}>{log.visitor_name} - {log.guests_count} Guests</Text>
              <View style={styles.logFooter}>
                <Text style={styles.logStatus}>Status: {log.status}</Text>
                <Text style={styles.logId} numberOfLines={1} ellipsizeMode="middle">ID: {log.ticket_id}</Text>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyState}>
            <View style={styles.clockIconContainer}>
              <Icon name="clock-time-four-outline" size={40} color="#748c94" />
            </View>
            <Text style={styles.emptyText}>No logs found for this selection.</Text>
          </View>
        )}
      </ScrollView>

      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {
            setShowDatePicker(Platform.OS === 'ios');
            if (selectedDate) setDate(selectedDate);
          }}
        />
      )}
      {/* Details Modal */}
      <Modal
        visible={!!selectedLog}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setSelectedLog(null)}
      >
        {selectedLog && (
          <SafeAreaView style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Log Details</Text>
              <TouchableOpacity onPress={() => setSelectedLog(null)} style={styles.closeBtn}>
                <Icon name="close" size={24} color="#1B5E20" />
              </TouchableOpacity>
            </View>
            <ScrollView contentContainerStyle={styles.modalContent}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Visitor Name</Text>
                <Text style={styles.detailValue}>{selectedLog.visitor_name || 'N/A'}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Category</Text>
                <Text style={styles.detailValue}>{selectedLog.category || 'N/A'}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Status</Text>
                <Text style={styles.detailValue}>{selectedLog.status}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Guests Count</Text>
                <Text style={styles.detailValue}>{selectedLog.guests_count || '1'}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Date</Text>
                <Text style={styles.detailValue}>{selectedLog.date || 'N/A'}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Booking Time</Text>
                <Text style={styles.detailValue}>{selectedLog.booking_time || 'N/A'}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Check-in Time</Text>
                <Text style={styles.detailValue}>{selectedLog.check_in_time || 'Not checked in'}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Check-out Time</Text>
                <Text style={styles.detailValue}>{selectedLog.check_out_time || 'Not checked out'}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Amount</Text>
                <Text style={styles.detailValue}>₹{selectedLog.amount || '0'}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Phone Number</Text>
                <Text style={styles.detailValue}>{selectedLog.phone_number || 'N/A'}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Location</Text>
                <Text style={styles.detailValue}>{selectedLog.location || 'N/A'}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Ticket ID</Text>
                <Text style={styles.detailValue}>{selectedLog.ticket_id || selectedLog.id}</Text>
              </View>
            </ScrollView>
          </SafeAreaView>
        )}
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F8E9'
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1B5E20'
  },
  subtitle: {
    fontSize: 16,
    color: '#2D6A4F',
    marginTop: 4
  },
  dateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FFF9C4',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1
  },
  dateText: {
    marginLeft: 6,
    fontSize: 14,
    fontWeight: '600',
    color: '#1B5E20'
  },
  segmentContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
    backgroundColor: '#FFF9C4',
    borderRadius: 8,
    padding: 4,
    marginBottom: 16
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 6
  },
  segmentBtnActive: {
    backgroundColor: '#FFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2
  },
  segmentText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2D6A4F'
  },
  segmentTextActive: {
    color: '#1B5E20'
  },
  filterContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
    paddingBottom: 10,
    alignItems: 'center',
  },
  filterChip: {
    backgroundColor: '#FFF',
    paddingHorizontal: 16,
    height: 44,
    justifyContent: 'center',
    borderRadius: 22,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#FFF9C4',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1B5E20'
  },
  filterChipActive: {
    backgroundColor: '#FBC02D',
    borderColor: '#FBC02D',
  },
  filterTextActive: {
    color: '#FFF'
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 100
  },
  clockIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 4,
    borderColor: '#FFF9C4',
  },
  emptyText: {
    fontSize: 16,
    color: '#2D6A4F',
    fontWeight: '500'
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 100,
    flexGrow: 1
  },
  logCard: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#FFF9C4',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2
  },
  logHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8
  },
  logType: {
    fontWeight: 'bold',
    color: '#1B5E20',
    fontSize: 14
  },
  logTime: {
    color: '#748c94',
    fontSize: 12
  },
  logDetails: {
    color: '#2D6A4F',
    fontSize: 14
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 60
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#2D6A4F'
  },
  logFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#FFF9C4',
    paddingTop: 8
  },
  logStatus: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FBC02D',
    textTransform: 'capitalize'
  },
  logId: {
    fontSize: 12,
    color: '#748c94',
    flexShrink: 1,
    marginLeft: 16,
    textAlign: 'right'
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#FFF'
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#FFF9C4'
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1B5E20'
  },
  closeBtn: {
    padding: 4
  },
  modalContent: {
    padding: 20,
    paddingBottom: 40
  },
  detailRow: {
    marginBottom: 20,
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F3F4F6'
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#748c94',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8
  },
  detailValue: {
    fontSize: 16,
    color: '#1B5E20',
    lineHeight: 24
  }
});
