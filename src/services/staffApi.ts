import { apiClient } from './apiClient';

export interface TaskLocation {
  task_id: number;
  latitude: number;
  longitude: number;
  recorded_at: string;
}

export const staffApi = {
  // 2.1 GET /v1/staff/roster
  getRoster: async (startDate: string, endDate: string) => {
    const response = await apiClient.get('/staff/roster', {
      params: { start_date: startDate, end_date: endDate }
    });
    return response.data;
  },

  // 2.2 POST /v1/staff/leave
  submitLeave: async (data: { reason: string; leaveType: string; startDate: string; endDate: string; image_upload?: string }) => {
    const response = await apiClient.post('/staff/leave', data);
    return response.data;
  },

  // 2.3 GET /v1/staff/leave
  getLeaveHistory: async () => {
    const response = await apiClient.get('/staff/leave');
    return response.data;
  },

  // 2.4 GET /v1/staff/leave-balance
  getLeaveBalance: async (year?: number) => {
    const response = await apiClient.get('/staff/leave-balance', {
      params: { year }
    });
    return response.data;
  },

  // 2.5 GET /v1/staff/attendance/today
  getTodayAttendance: async () => {
    const response = await apiClient.get('/staff/attendance/today');
    return response.data;
  },

  // 2.6 POST /v1/staff/check-in
  checkInAttendance: async (latitude?: number, longitude?: number) => {
    const response = await apiClient.post('/staff/check-in', { latitude, longitude });
    return response.data;
  },

  // 2.7 POST /v1/staff/check-out
  checkOutAttendance: async () => {
    const response = await apiClient.post('/staff/check-out');
    return response.data;
  },

  // 2.8 PATCH /v1/staff/tasks/{id}/status
  updateTaskStatus: async (taskId: number | string, status: 'not-started' | 'in-progress' | 'completed', latitude?: number, longitude?: number) => {
    const response = await apiClient.patch(`/staff/tasks/${taskId}/status`, {
      status,
      latitude,
      longitude
    });
    return response.data;
  },

  // 2.9 POST /v1/staff/tasks/{id}/updates
  addTaskUpdate: async (taskId: number | string, data: any) => {
    const response = await apiClient.post(`/staff/tasks/${taskId}/updates`, data);
    return response.data;
  },

  // 2.10 GET /v1/staff/tasks/{id}/updates
  getTaskUpdates: async (taskId: number | string) => {
    const response = await apiClient.get(`/staff/tasks/${taskId}/updates`);
    return response.data;
  },

  // 2.11 POST /v1/staff/tasks/locations/batch
  batchSyncLocations: async (locations: TaskLocation[]) => {
    const response = await apiClient.post('/staff/tasks/locations/batch', { locations });
    return response.data;
  },

  // 2.12 GET /v1/staff/my-payslips
  getPayslips: async () => {
    const response = await apiClient.get('/staff/my-payslips');
    return response.data;
  }
};
