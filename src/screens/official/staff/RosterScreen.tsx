import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal, TextInput, Platform, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import DateTimePicker from '@react-native-community/datetimepicker';
import * as ImagePicker from 'expo-image-picker';
import { staffApi } from '../../../services/staffApi';

export default function RosterScreen() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isLeaveModalVisible, setLeaveModalVisible] = useState(false);
  const [leaveType, setLeaveType] = useState('Personal');
  const [reason, setReason] = useState('');
  
  const [weeklyStats, setWeeklyStats] = useState({ completed: 0, pending: 0, attendance: 0 });
  const [loadingStats, setLoadingStats] = useState(false);

  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);
  const [fileName, setFileName] = useState('');

  const pickImage = async (useCamera: boolean) => {
    let result;
    if (useCamera) {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        Alert.alert('Permission Denied', 'Camera permission is required to take photos.');
        return;
      }
      result = await ImagePicker.launchCameraAsync({ quality: 0.5 });
    } else {
      result = await ImagePicker.launchImageLibraryAsync({ quality: 0.5 });
    }
    
    if (!result.canceled && result.assets && result.assets.length > 0) {
      const uri = result.assets[0].uri;
      setFileName(uri.split('/').pop() || 'document.jpg');
    }
  };

  const submitApplication = async () => {
    if (!reason.trim()) {
      Alert.alert('Error', 'Please provide a reason for your leave.');
      return;
    }

    try {
      await staffApi.submitLeave({
        reason,
        leaveType: leaveType.toLowerCase(),
        startDate: startDate.toISOString().split('T')[0],
        endDate: endDate.toISOString().split('T')[0],
      });
      Alert.alert('Success', 'Your leave application has been submitted successfully!', [
        { text: 'OK', onPress: () => {
            setLeaveModalVisible(false);
            setReason('');
            setFileName('');
        }}
      ]);
    } catch (error: any) {
      console.log('API Error submitting leave:', error);
      const errorMsg = error.response?.data?.message || 'Failed to submit leave application to the server.';
      Alert.alert('Submission Failed', errorMsg, [
        { text: 'OK' }
      ]);
    }
  };

  const generateWeekDays = (baseDate: Date) => {
    const days = [];
    const current = new Date(baseDate);
    const dayOfWeek = current.getDay() || 7; 
    current.setDate(current.getDate() - dayOfWeek + 1);
    
    for (let i = 0; i < 7; i++) {
      const d = new Date(current);
      d.setDate(current.getDate() + i);
      days.push({
        day: d.toLocaleDateString('en-US', { weekday: 'short' }),
        date: d.getDate(),
        fullDate: d
      });
    }
    return days;
  };

  const weekDays = generateWeekDays(currentDate);
  const weekStartDate = weekDays[0].fullDate.toISOString().split('T')[0];
  const weekEndDate = weekDays[6].fullDate.toISOString().split('T')[0];

  React.useEffect(() => {
    const fetchWeekData = async () => {
      setLoadingStats(true);
      try {
        const response = await staffApi.getRoster(weekStartDate, weekEndDate);
        let allTasks: any[] = [];
        
        if (response?.roster) {
          Object.values(response.roster).forEach((day: any) => {
            if (day.tasks && Array.isArray(day.tasks)) {
              allTasks = [...allTasks, ...day.tasks];
            }
          });
        } else if (Array.isArray(response)) {
          allTasks = response;
        } else if (response?.data && Array.isArray(response.data)) {
          allTasks = response.data;
        } else if (response?.tasks && Array.isArray(response.tasks)) {
          allTasks = response.tasks;
        } else if (response?.data?.data && Array.isArray(response.data.data)) {
          allTasks = response.data.data;
        }

        let completed = 0;
        let pending = 0;
        allTasks.forEach(t => {
          if (t.status === 'completed' || t.status === 'done') completed++;
          else pending++;
        });
        const total = completed + pending;
        const attendance = total === 0 ? 0 : Math.round((completed / total) * 100);

        setWeeklyStats({ completed, pending, attendance });
      } catch (error) {
        console.log('API Error fetching weekly roster stats:', error);
        setWeeklyStats({ completed: 0, pending: 0, attendance: 0 });
      } finally {
        setLoadingStats(false);
      }
    };

    fetchWeekData();
  }, [weekStartDate]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Duty Roster</Text>
            <TouchableOpacity style={styles.dateSelector} onPress={() => setShowDatePicker(true)}>
              <Text style={styles.subtitle}>
                {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </Text>
              <Icon name="chevron-down" size={16} color="#2D6A4F" style={{ marginLeft: 4, marginTop: 4 }} />
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.leaveBtn} onPress={() => setLeaveModalVisible(true)}>
            <Icon name="plus" size={16} color="#FFF" />
            <Text style={styles.leaveBtnText}>Leave</Text>
          </TouchableOpacity>
        </View>

        {/* Stats Section */}
        {loadingStats ? (
          <ActivityIndicator size="large" color="#FBC02D" style={{ marginVertical: 20 }} />
        ) : (
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <View style={[styles.statIconWrap, { backgroundColor: '#FFF9C4' }]}>
                <Icon name="check" size={20} color="#FBC02D" />
              </View>
              <View>
                <Text style={styles.statValue}>{weeklyStats.completed.toString().padStart(2, '0')}</Text>
                <Text style={styles.statLabel}>Completed</Text>
              </View>
            </View>

            <View style={styles.statCard}>
              <View style={[styles.statIconWrap, { backgroundColor: '#FFF9C4' }]}>
                <Icon name="clock-outline" size={20} color="#2D6A4F" />
              </View>
              <View>
                <Text style={styles.statValue}>{weeklyStats.pending.toString().padStart(2, '0')}</Text>
                <Text style={styles.statLabel}>Pending</Text>
              </View>
            </View>

            <View style={styles.statCard}>
              <View style={[styles.statIconWrap, { backgroundColor: '#FFF9C4' }]}>
                <Icon name="shield-outline" size={20} color="#1B5E20" />
              </View>
              <View>
                <Text style={styles.statValue}>{weeklyStats.attendance}%</Text>
                <Text style={styles.statLabel}>Attendance</Text>
              </View>
            </View>
          </View>
        )}

        {/* Calendar Strip */}
        <View style={styles.calendarStrip}>
          <TouchableOpacity style={styles.nextWeekBtn} onPress={() => {
            const prevWeek = new Date(currentDate);
            prevWeek.setDate(currentDate.getDate() - 7);
            setCurrentDate(prevWeek);
          }}>
            <Icon name="chevron-left" size={24} color="#FBC02D" />
          </TouchableOpacity>
          
          {weekDays.map((item, index) => {
            const isSelected = currentDate.toDateString() === item.fullDate.toDateString();
            return (
              <TouchableOpacity
                key={index}
                style={styles.dayContainer}
                onPress={() => setCurrentDate(item.fullDate)}
              >
                <Text style={[styles.dayText, isSelected && styles.dayTextActive]}>{item.day}</Text>
                <View style={[styles.dateCircle, isSelected && styles.dateCircleActive]}>
                  <Text style={[styles.dateText, isSelected && styles.dateTextActive]}>{item.date}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
          
          <TouchableOpacity style={styles.nextWeekBtn} onPress={() => {
            const nextWeek = new Date(currentDate);
            nextWeek.setDate(currentDate.getDate() + 7);
            setCurrentDate(nextWeek);
          }}>
            <Icon name="chevron-right" size={24} color="#FBC02D" />
          </TouchableOpacity>
        </View>

        {/* Timeline Header */}
        <View style={styles.timelineHeader}>
          <Text style={styles.timelineTitle}>Schedule Timeline</Text>
          <View style={styles.timelineDivider} />
        </View>
        <Text style={styles.timelineDate}>
          {currentDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </Text>

        {/* Timeline Empty State */}
        <View style={styles.timelineEmptyCard}>
          <Icon name="check" size={40} color="#FBC02D" style={styles.emptyIcon} />
          <Text style={styles.emptyText}>No tasks for this day.</Text>
        </View>
      </ScrollView>

      {/* Leave Application Modal */}
      <Modal
        visible={isLeaveModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setLeaveModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Apply Leave</Text>
              <TouchableOpacity onPress={() => setLeaveModalVisible(false)}>
                <Icon name="close" size={24} color="#1A1C1E" />
              </TouchableOpacity>
            </View>

            {/* Leave Type */}
            <Text style={styles.inputLabel}>LEAVE TYPE</Text>
            <View style={styles.leaveTypeContainer}>
              {['Sick', 'Personal', 'Annual'].map((type) => (
                <TouchableOpacity
                  key={type}
                  style={[styles.leaveTypeBtn, leaveType === type && styles.leaveTypeBtnActive]}
                  onPress={() => setLeaveType(type)}
                >
                  <Text style={[styles.leaveTypeText, leaveType === type && styles.leaveTypeTextActive]}>{type}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Dates */}
            <View style={styles.dateRow}>
              <View style={styles.dateInputContainer}>
                <Text style={styles.inputLabel}>START DATE</Text>
                <TouchableOpacity style={styles.dateInput} onPress={() => setShowStartDatePicker(true)}>
                  <Text style={styles.dateInputValue}>{startDate.toLocaleDateString('en-CA')}</Text>
                  <Icon name="calendar-outline" size={20} color="#748c94" />
                </TouchableOpacity>
              </View>
              <View style={styles.dateInputContainer}>
                <Text style={styles.inputLabel}>END DATE</Text>
                <TouchableOpacity style={styles.dateInput} onPress={() => setShowEndDatePicker(true)}>
                  <Text style={styles.dateInputValue}>{endDate.toLocaleDateString('en-CA')}</Text>
                  <Icon name="calendar-outline" size={20} color="#748c94" />
                </TouchableOpacity>
              </View>
            </View>

            {/* Reason */}
            <Text style={styles.inputLabel}>REASON FOR LEAVE</Text>
            <TextInput
              style={styles.reasonInput}
              placeholder="Briefly describe why you need leave..."
              placeholderTextColor="#748c94"
              multiline
              textAlignVertical="top"
              value={reason}
              onChangeText={setReason}
            />

            {/* Supporting Document */}
            <Text style={styles.inputLabel}>SUPPORTING DOCUMENT</Text>
            {fileName ? (
              <View style={styles.fileSelectedContainer}>
                <Icon name="file-document-outline" size={20} color="#FBC02D" />
                <Text style={styles.fileSelectedText}>{fileName}</Text>
                <TouchableOpacity onPress={() => setFileName('')}>
                  <Icon name="close" size={20} color="#EF4444" />
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.documentRow}>
                <TouchableOpacity style={styles.documentBtn} onPress={() => pickImage(true)}>
                  <Icon name="camera-outline" size={20} color="#FBC02D" />
                  <Text style={styles.documentBtnText}>Camera</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.documentBtn} onPress={() => pickImage(false)}>
                  <Icon name="image-outline" size={20} color="#FBC02D" />
                  <Text style={styles.documentBtnText}>Gallery</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Submit Button */}
            <TouchableOpacity style={styles.submitBtn} onPress={submitApplication}>
              <Text style={styles.submitBtnText}>Submit Application</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {showStartDatePicker && (
        <DateTimePicker
          value={startDate}
          mode="date"
          display="default"
          onValueChange={(event, date) => {
            setShowStartDatePicker(Platform.OS === 'ios');
            if (date) setStartDate(date);
          }}
          onDismiss={() => setShowStartDatePicker(false)}
        />
      )}
      {showEndDatePicker && (
        <DateTimePicker
          value={endDate}
          mode="date"
          display="default"
          onValueChange={(event, date) => {
            setShowEndDatePicker(Platform.OS === 'ios');
            if (date) setEndDate(date);
          }}
          onDismiss={() => setShowEndDatePicker(false)}
        />
      )}

      {showDatePicker && (
        <DateTimePicker
          value={currentDate}
          mode="date"
          display="default"
          onValueChange={(event, date) => {
            setShowDatePicker(Platform.OS === 'ios');
            if (date) setCurrentDate(date);
          }}
          onDismiss={() => setShowDatePicker(false)}
        />
      )}

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F8E9'
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1B5E20',
  },
  subtitle: {
    fontSize: 14,
    color: '#2D6A4F',
    marginTop: 4,
  },
  dateSelector: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  leaveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FBC02D',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 24,
  },
  leaveBtnText: {
    color: '#FFF',
    fontWeight: '600',
    fontSize: 14,
    marginLeft: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 10,
    borderRadius: 16,
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#FFF9C4'
  },
  statIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1B5E20',
  },
  statLabel: {
    fontSize: 10,
    color: '#2D6A4F',
  },
  calendarStrip: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  dayContainer: {
    alignItems: 'center',
  },
  dayText: {
    fontSize: 12,
    color: '#748c94',
    marginBottom: 8,
    fontWeight: '500'
  },
  dayTextActive: {
    color: '#FBC02D',
    fontWeight: 'bold'
  },
  dateCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dateCircleActive: {
    backgroundColor: '#FBC02D',
  },
  dateText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1B5E20',
  },
  dateTextActive: {
    color: '#FFF',
  },
  nextWeekBtn: {
    padding: 8,
  },
  timelineHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  timelineTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1B5E20',
    marginRight: 16,
  },
  timelineDivider: {
    flex: 1,
    height: 1,
    backgroundColor: '#FFF9C4',
  },
  timelineDate: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1B5E20',
    marginBottom: 20,
  },
  timelineEmptyCard: {
    borderWidth: 1,
    borderColor: '#FFF9C4',
    borderRadius: 24,
    padding: 40,
    alignItems: 'center',
    backgroundColor: '#FFF',
  },
  emptyIcon: {
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 16,
    color: '#2D6A4F',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  modalContent: {
    width: '100%',
    backgroundColor: '#FFF',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#FFF9C4',
    paddingBottom: 16
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1B5E20'
  },
  inputLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#748c94',
    marginBottom: 8,
    marginTop: 16,
    textTransform: 'uppercase'
  },
  leaveTypeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8
  },
  leaveTypeBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: '#FFF9C4',
  },
  leaveTypeBtnActive: {
    backgroundColor: '#FBC02D'
  },
  leaveTypeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1B5E20'
  },
  leaveTypeTextActive: {
    color: '#FFF'
  },
  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16
  },
  dateInputContainer: {
    flex: 1
  },
  dateInput: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FFF9C4',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
    backgroundColor: '#FFF'
  },
  dateInputValue: {
    fontSize: 14,
    color: '#1B5E20',
    fontWeight: '500'
  },
  reasonInput: {
    borderWidth: 1,
    borderColor: '#FFF9C4',
    borderRadius: 8,
    padding: 12,
    height: 100,
    fontSize: 14,
    color: '#1B5E20',
    backgroundColor: '#FFF'
  },
  documentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16
  },
  documentBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#FFF9C4',
    borderRadius: 8,
    height: 44,
    backgroundColor: '#FFF',
    gap: 8
  },
  documentBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1B5E20'
  },
  submitBtn: {
    backgroundColor: '#FBC02D',
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 32
  },
  submitBtnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold'
  },
  fileSelectedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF9C4',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#C8E6C9'
  },
  fileSelectedText: {
    flex: 1,
    marginLeft: 8,
    color: '#1B5E20',
    fontSize: 14,
    fontWeight: '500'
  }
});
