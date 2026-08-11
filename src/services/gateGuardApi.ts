import { apiClient } from './apiClient';

export interface GateStats {
  today: string;
  stats: {
    total_expected: number;
    checked_in: number;
    checked_out: number;
    pending: number;
    by_category: Record<string, any>;
  };
  recent_activity: any[];
}

export interface VisitorLog {
  id: number;
  visitor_name: string;
  ticket_id: string;
  status: string;
  category: string;
  guests_count: number;
  date: string;
  booking_time: string;
  amount: number;
  phone_number?: string;
  location?: string;
  visitor_image?: string;
  check_in_time?: string;
  check_out_time?: string;
}

export const gateGuardApi = {
  // 1.1 GET /v1/logs
  getLogs: async (params: { date?: string; search?: string; tab?: string; category?: string; page?: number }) => {
    const response = await apiClient.get('/logs', { params });
    return response.data;
  },

  // 1.2 POST /v1/logs
  createLog: async (data: any) => {
    const response = await apiClient.post('/logs', data);
    return response.data;
  },

  // 1.3 PATCH /v1/logs/{id}/status
  updateLogStatus: async (id: number | string, status: 'checked-in' | 'checked-out') => {
    const response = await apiClient.patch(`/logs/${id}/status`, { status });
    return response.data;
  },

  // 1.4 GET /v1/gate/verify/{identifier}
  verifyScan: async (identifier: string) => {
    const response = await apiClient.get(`/gate/verify/${identifier}`);
    return response.data;
  },

  // 1.5 PATCH /v1/gate/check-in
  checkIn: async (ticketId: string, category: string, notes?: string) => {
    const response = await apiClient.patch('/gate/check-in', {
      ticket_id: ticketId,
      category,
      notes
    });
    return response.data;
  },

  // 1.6 PATCH /v1/gate/check-out
  checkOut: async (ticketId: string, category: string, notes?: string) => {
    const response = await apiClient.patch('/gate/check-out', {
      ticket_id: ticketId,
      category,
      notes
    });
    return response.data;
  },

  // 1.7 GET /v1/gate/stats
  getStats: async (): Promise<GateStats> => {
    const response = await apiClient.get('/gate/stats');
    return response.data;
  }
};
