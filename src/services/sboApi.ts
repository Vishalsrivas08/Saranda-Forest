import { apiClient } from './apiClient';

export interface SboStats {
  active_patrols: number;
  sos_alerts: number;
}

export interface StaffTask {
  id: string | number;
  title: string;
  assignee: string;
  status: 'Pending' | 'Completed' | 'done';
  date: string;
  time?: string;
}

export interface LeaveRequest {
  id: string | number;
  applicant: string;
  type: string;
  dates: string;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

export const sboApi = {
  getDashboardStats: async (): Promise<SboStats> => {
    const response = await apiClient.get('/sbo/dashboard/stats');
    return response.data;
  },

  getTasks: async (): Promise<StaffTask[]> => {
    const response = await apiClient.get('/sbo/tasks');
    return response.data?.tasks || response.data || [];
  },

  assignTask: async (data: { title: string; assignee: string; date: string }): Promise<StaffTask> => {
    const response = await apiClient.post('/sbo/tasks', data);
    return response.data;
  },

  updateTaskStatus: async (taskId: string | number, status: 'Pending' | 'Completed'): Promise<any> => {
    const response = await apiClient.patch(`/sbo/tasks/${taskId}/status`, { status });
    return response.data;
  },

  getLeaveRequests: async (): Promise<LeaveRequest[]> => {
    const response = await apiClient.get('/sbo/leave-requests');
    return response.data?.requests || response.data || [];
  },

  approveLeave: async (requestId: string | number): Promise<any> => {
    const response = await apiClient.post(`/sbo/leave-requests/${requestId}/approve`);
    return response.data;
  },

  rejectLeave: async (requestId: string | number): Promise<any> => {
    const response = await apiClient.post(`/sbo/leave-requests/${requestId}/reject`);
    return response.data;
  }
};
