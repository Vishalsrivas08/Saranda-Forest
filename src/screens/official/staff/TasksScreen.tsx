import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Platform, Alert, ActivityIndicator, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { staffApi } from '../../../services/staffApi';

export default function TasksScreen() {
  const [activeTab, setActiveTab] = useState('Assigned Tasks');
  const [searchQuery, setSearchQuery] = useState('');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedTask, setSelectedTask] = useState<any | null>(null);

  useEffect(() => {
    fetchTasks();
    findMyTasks(); // Debug function
  }, [date]);

  const findMyTasks = async () => {
    try {
      const resp = await staffApi.getRoster('2026-07-01', '2026-08-31');
      if (resp && resp.roster) {
        const datesWithTasks = Object.keys(resp.roster).filter(k => resp.roster[k].tasks && resp.roster[k].tasks.length > 0);
        if (datesWithTasks.length > 0) {
          Alert.alert('Found your tasks!', 'Your tasks are assigned on these dates: ' + datesWithTasks.join(', '));
        } else {
          Alert.alert('No Tasks Found', 'Searched from July 1 to Aug 31, and still found 0 tasks in the roster object.');
        }
      }
    } catch(e) {
      console.log('Find Tasks Error', e);
    }
  };

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const formattedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
      const response = await staffApi.getRoster(formattedDate, formattedDate);
      console.log('Raw Tasks Response:', response);

      let extractedTasks = [];
      if (response?.roster?.[formattedDate]?.tasks && Array.isArray(response.roster[formattedDate].tasks)) {
        extractedTasks = response.roster[formattedDate].tasks;
      } else if (Array.isArray(response)) {
        extractedTasks = response;
      } else if (response && Array.isArray(response.data)) {
        extractedTasks = response.data;
      } else if (response && Array.isArray(response.tasks)) {
        extractedTasks = response.tasks;
      } else if (response?.data && Array.isArray(response.data.data)) {
        extractedTasks = response.data.data;
      }
      
      setTasks(extractedTasks);
    } catch (error) {
      console.log('API Error fetching tasks:', error);
      Alert.alert('Error', 'Failed to fetch tasks from the server.');
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  const changeTaskStatus = async (taskId: string, status: 'in-progress' | 'completed') => {
    try {
      await staffApi.updateTaskStatus(taskId, status);
      setTasks(prevTasks => prevTasks.map(task => 
        task.id === taskId ? { ...task, status } : task
      ));
      Alert.alert('Success', `Task marked as ${status.replace('-', ' ')}!`);
    } catch (error) {
      console.log(`API Error updating task status to ${status}:`, error);
      Alert.alert('Error', 'Failed to update task status on the server.');
    }
  };

  const filteredTasks = tasks.filter(task => {
    const isCompleted = task.status === 'completed' || task.status === 'done';
    
    if (activeTab === 'Assigned Tasks' && isCompleted) return false;
    if (activeTab === 'Past Tasks' && !isCompleted) return false;
    
    const title = task.title || task.name || task.description || '';
    if (searchQuery && !title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    
    return true;
  });
  
  const getGateName = (task: any) => {
    if (!task) return 'No specific gate';
    if (task.gate_name) return task.gate_name;
    if (task.gate && typeof task.gate === 'string') return task.gate;
    if (task.gate && typeof task.gate === 'object') return task.gate.name || task.gate.title || task.gate.gate_name || 'Selected Gate';
    if (task.assigned_gate) return task.assigned_gate;
    return 'No specific gate';
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>My Tasks</Text>
          <Text style={styles.subtitle}>Manage your daily assignments</Text>
        </View>
      </View>

      {/* Search and Date Row */}
      <View style={styles.searchRow}>
        <View style={styles.searchContainer}>
          <Icon name="magnify" size={20} color="#2D6A4F" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search Tasks..."
            placeholderTextColor="#2D6A4F"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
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
        {['Assigned Tasks', 'Past Tasks'].map((tab) => (
          <TouchableOpacity 
            key={tab} 
            style={[styles.segmentBtn, activeTab === tab ? styles.segmentBtnActive : null]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.segmentText, activeTab === tab ? styles.segmentTextActive : null]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Tasks List */}
      <ScrollView contentContainerStyle={styles.listContainer}>
        {loading ? (
          <ActivityIndicator size="large" color="#FBC02D" style={{ marginTop: 40 }} />
        ) : filteredTasks.length > 0 ? (
          filteredTasks.map(task => (
            <TouchableOpacity key={task.id} style={styles.taskCard} onPress={() => setSelectedTask(task)}>
              <View style={styles.taskHeader}>
                <View style={styles.taskHeaderLeft}>
                  <Text style={styles.taskTitle}>{task.title || task.name || task.task_name || 'Unnamed Task'}</Text>
                  <Text style={styles.taskTime}>Scheduled: {task.time || task.scheduled_time || 'No time set'}</Text>
                </View>
                {(task.status === 'completed' || task.status === 'done') ? (
                  <View style={styles.completedBadge}>
                    <Icon name="check-circle" size={14} color="#FBC02D" />
                    <Text style={styles.completedBadgeText}>Done</Text>
                  </View>
                ) : null}
              </View>
              
              {task.status !== 'completed' && task.status !== 'done' ? (
                <View style={styles.taskFooter}>
                  {task.status !== 'in-progress' ? (
                    <TouchableOpacity style={[styles.statusBtn, styles.btnInProgress]} onPress={(e) => { e.stopPropagation(); changeTaskStatus(task.id, 'in-progress'); }}>
                      <Icon name="play-circle-outline" size={18} color="#F59E0B" />
                      <Text style={[styles.statusBtnText, { color: '#F59E0B' }]}>Start Task</Text>
                    </TouchableOpacity>
                  ) : (
                    <View style={[styles.statusBtn, styles.btnInProgress, { opacity: 0.8 }]}>
                      <Icon name="clock-outline" size={18} color="#F59E0B" />
                      <Text style={[styles.statusBtnText, { color: '#F59E0B' }]}>In-Progress</Text>
                    </View>
                  )}
                  <TouchableOpacity style={[styles.statusBtn, styles.btnCompleted]} onPress={(e) => { e.stopPropagation(); changeTaskStatus(task.id, 'completed'); }}>
                    <Icon name="check-circle-outline" size={18} color="#FBC02D" />
                    <Text style={[styles.statusBtnText, { color: '#FBC02D' }]}>Complete</Text>
                  </TouchableOpacity>
                </View>
              ) : null}
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyState}>
            <View style={styles.checkIconContainer}>
              <Icon name="check" size={40} color="#748c94" />
            </View>
            <Text style={styles.emptyText}>No tasks found.</Text>
          </View>
        )}
      </ScrollView>

      {showDatePicker ? (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onValueChange={(event, selectedDate) => {
            setShowDatePicker(Platform.OS === 'ios');
            if (selectedDate) setDate(selectedDate);
          }}
          onDismiss={() => setShowDatePicker(false)}
        />
      ) : null}

      {/* Task Details Modal */}
      <Modal
        visible={!!selectedTask}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setSelectedTask(null)}
      >
        {selectedTask && (
          <SafeAreaView style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Task Details</Text>
              <TouchableOpacity onPress={() => setSelectedTask(null)} style={styles.closeBtn}>
                <Icon name="close" size={24} color="#1B5E20" />
              </TouchableOpacity>
            </View>
            <ScrollView contentContainerStyle={styles.modalContent}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Title</Text>
                <Text style={styles.detailValue}>{selectedTask.title || selectedTask.name || selectedTask.task_name}</Text>
              </View>
              
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Description</Text>
                <Text style={styles.detailValue}>{selectedTask.description || 'No description provided.'}</Text>
              </View>

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Task Type</Text>
                <Text style={styles.detailValue}>{selectedTask.task_type || (selectedTask.recurring ? 'Recurring' : 'One-time')}</Text>
              </View>

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Priority</Text>
                <Text style={styles.detailValue}>{selectedTask.priority || 'Medium'}</Text>
              </View>

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Time</Text>
                <Text style={styles.detailValue}>{selectedTask.time || selectedTask.scheduled_time || 'No specific time'}</Text>
              </View>

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Gate</Text>
                <Text style={styles.detailValue}>{getGateName(selectedTask)}</Text>
              </View>

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>GPS Tracking</Text>
                <View style={styles.gpsBadge}>
                  <Icon name={(selectedTask.gps_tracking ? "crosshairs-gps" : "cancel") as any} size={16} color={selectedTask.gps_tracking ? "#FBC02D" : "#748c94"} />
                  <Text style={[styles.gpsText, { color: selectedTask.gps_tracking ? '#FBC02D' : '#748c94' }]}>
                    {selectedTask.gps_tracking ? 'Enabled' : 'Disabled'}
                  </Text>
                </View>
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
  searchRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    alignItems: 'center',
    gap: 12
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF9C4',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 40
  },
  searchIcon: {
    marginRight: 8
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#1B5E20'
  },
  dateBtn: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#FFF', 
    paddingHorizontal: 12,
    height: 40,
    borderRadius: 8, 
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
  emptyState: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    paddingBottom: 100 
  },
  checkIconContainer: { 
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
  taskCard: {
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
  taskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8
  },
  taskHeaderLeft: {
    flex: 1,
    paddingRight: 12
  },
  taskTitle: {
    fontWeight: 'bold',
    color: '#1B5E20',
    fontSize: 16,
    marginBottom: 4
  },
  taskTime: {
    color: '#2D6A4F',
    fontSize: 14
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF9C4',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start'
  },
  completedBadgeText: {
    color: '#FBC02D',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4
  },
  taskFooter: {
    marginTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 12,
    flexDirection: 'row',
    gap: 12
  },
  statusBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1
  },
  btnInProgress: {
    backgroundColor: '#FEF3C7',
    borderColor: '#FDE68A'
  },
  btnCompleted: {
    backgroundColor: '#FFF9C4',
    borderColor: '#C8E6C9'
  },
  statusBtnText: {
    fontWeight: '600',
    fontSize: 14,
    marginLeft: 8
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
  },
  gpsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4
  },
  gpsText: {
    marginLeft: 6,
    fontSize: 14,
    fontWeight: '600'
  }
});
