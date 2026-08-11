import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { Colors } from '../../../constants/Colors';
import { Theme } from '../../../constants/Theme';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';

import { sboApi, StaffTask } from '../../../services/sboApi';

export default function DivisionTasksScreen() {
  const [tasks, setTasks] = useState<StaffTask[]>([]);
  const [loading, setLoading] = useState(false);

  const [showAssignModal, setShowAssignModal] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskAssignee, setNewTaskAssignee] = useState('');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const data = await sboApi.getTasks();
      setTasks(data);
    } catch (error) {
      console.log('API Error fetching SBO tasks:', error);
      // Fallback data
      setTasks([
        { id: '1', title: 'Patrol North Gate', assignee: 'Ramesh (Guard)', status: 'Pending', date: 'Today, 10:00 AM' },
        { id: '2', title: 'Check Waterhole B', assignee: 'Suresh (Guard)', status: 'Completed', date: 'Today, 08:00 AM' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleAssignTask = async () => {
    if (!newTaskTitle || !newTaskAssignee) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      const newTask = await sboApi.assignTask({
        title: newTaskTitle,
        assignee: newTaskAssignee,
        date: new Date().toISOString(),
      });
      setTasks([newTask, ...tasks]);
      setShowAssignModal(false);
      setNewTaskTitle('');
      setNewTaskAssignee('');
      Alert.alert('Success', 'Task assigned successfully');
    } catch (error) {
      console.log('Error assigning task:', error);
      // Fallback local update
      const localTask: StaffTask = {
        id: Math.random().toString(),
        title: newTaskTitle,
        assignee: newTaskAssignee,
        status: 'Pending',
        date: 'Today, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setTasks([localTask, ...tasks]);
      setShowAssignModal(false);
      setNewTaskTitle('');
      setNewTaskAssignee('');
      Alert.alert('Success (Offline)', 'Task assigned locally');
    }
  };

  const markTaskComplete = async (taskId: string | number) => {
    try {
      await sboApi.updateTaskStatus(taskId, 'Completed');
      setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: 'Completed' } : t));
    } catch (error) {
      console.log('Error updating task:', error);
      setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: 'Completed' } : t));
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Task Management</Text>
          <Text style={styles.headerSubtitle}>Assign & monitor staff duties</Text>
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={() => setShowAssignModal(true)}>
          <Icon name="plus" size={24} color={Colors.white} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.sectionTitle}>Active Assignments</Text>
        
        {loading ? (
          <ActivityIndicator size="large" color={Colors.primary} style={{ marginTop: 20 }} />
        ) : tasks.length === 0 ? (
          <Text style={{ color: Colors.placeholder, marginTop: 10 }}>No tasks found.</Text>
        ) : (
          tasks.map((task) => (
            <View key={task.id} style={styles.taskCard}>
              <View style={styles.taskHeader}>
                <Text style={styles.taskTitle}>{task.title}</Text>
                <View style={[styles.badge, (task.status === 'Completed' || task.status === 'done') ? styles.badgeSuccess : styles.badgePending]}>
                  <Text style={[styles.badgeText, (task.status === 'Completed' || task.status === 'done') ? styles.badgeTextSuccess : styles.badgeTextPending]}>
                    {task.status}
                  </Text>
                </View>
              </View>
              <View style={styles.taskDetails}>
                <View style={styles.taskRow}>
                  <Icon name="account" size={16} color={Colors.textSecondary} />
                  <Text style={styles.taskText}>{task.assignee}</Text>
                </View>
                <View style={styles.taskRow}>
                  <Icon name="clock-outline" size={16} color={Colors.textSecondary} />
                  <Text style={styles.taskText}>{task.date}</Text>
                </View>
              </View>
              {task.status !== 'Completed' && task.status !== 'done' && (
                <View style={{ marginTop: 16, borderTopWidth: 1, borderTopColor: Colors.background, paddingTop: 12 }}>
                  <TouchableOpacity style={styles.markCompleteBtn} onPress={() => markTaskComplete(task.id)}>
                    <Icon name="check-circle-outline" size={18} color={Colors.primary} />
                    <Text style={styles.markCompleteText}>Mark Complete</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          ))
        )}
      </ScrollView>

      {/* Assign Task Modal */}
      <Modal visible={showAssignModal} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowAssignModal(false)} style={styles.modalCloseBtn}>
              <Icon name="close" size={24} color={Colors.text} />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Assign New Task</Text>
            <View style={{ width: 40 }} />
          </View>
          
          <ScrollView contentContainerStyle={styles.modalContent}>
            <Input
              label="Task Title"
              placeholder="e.g. Inspect Fence Sector 4"
              value={newTaskTitle}
              onChangeText={setNewTaskTitle}
            />
            
            <Input
              label="Assign To (Staff Name/ID)"
              placeholder="e.g. Ramesh"
              value={newTaskAssignee}
              onChangeText={setNewTaskAssignee}
            />

            <Button 
              title="ASSIGN TASK" 
              onPress={handleAssignTask} 
              style={{ marginTop: Theme.spacing.l }} 
            />
          </ScrollView>
        </SafeAreaView>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: Theme.spacing.l,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitle: { fontSize: Theme.typography.sizes.xl, fontWeight: 'bold', color: Colors.primaryDark },
  headerSubtitle: { fontSize: Theme.typography.sizes.s, color: Colors.textSecondary, marginTop: 2 },
  addBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...Theme.shadows.medium,
  },
  scroll: { padding: Theme.spacing.l, paddingBottom: 100 },
  sectionTitle: { fontSize: Theme.typography.sizes.l, fontWeight: 'bold', color: Colors.primaryLight, marginBottom: Theme.spacing.m },
  
  taskCard: {
    backgroundColor: Colors.white,
    padding: Theme.spacing.m,
    borderRadius: Theme.borderRadius.m,
    marginBottom: Theme.spacing.m,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Theme.shadows.light,
  },
  taskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Theme.spacing.s,
  },
  taskTitle: {
    fontSize: Theme.typography.sizes.m,
    fontWeight: 'bold',
    color: Colors.text,
    flex: 1,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Theme.borderRadius.round,
  },
  badgePending: { backgroundColor: Colors.warning + '20' },
  badgeSuccess: { backgroundColor: Colors.success + '20' },
  badgeText: { fontSize: Theme.typography.sizes.xs, fontWeight: 'bold' },
  badgeTextPending: { color: '#B45309' }, // Darker warning color for text
  badgeTextSuccess: { color: '#047857' }, // Darker success color for text
  
  taskDetails: {
    marginTop: Theme.spacing.s,
    paddingTop: Theme.spacing.s,
    borderTopWidth: 1,
    borderTopColor: Colors.background,
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  taskText: {
    fontSize: Theme.typography.sizes.s,
    color: Colors.textSecondary,
    marginLeft: 6,
  },

  modalContainer: { flex: 1, backgroundColor: Colors.white },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Theme.spacing.l,
    borderBottomWidth: 1,
    borderBottomColor: Colors.background,
  },
  modalCloseBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalTitle: { fontSize: Theme.typography.sizes.l, fontWeight: 'bold', color: Colors.text },
  modalContent: { padding: Theme.spacing.l },
  markCompleteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary + '10',
    paddingVertical: 10,
    borderRadius: 8
  },
  markCompleteText: {
    color: Colors.primary,
    fontWeight: '600',
    fontSize: 14,
    marginLeft: 8
  }
});
