import MockAdapter from 'axios-mock-adapter';
import { AxiosInstance } from 'axios';

export const setupMockApi = (client: AxiosInstance) => {
  // Pass the axios instance to the mock adapter, delay response to simulate network latency
  const mock = new MockAdapter(client, { delayResponse: 800 });

  // 1. Gate Logs API (/v1/logs)
  mock.onGet(/\/logs/).reply((config) => {
    const tab = config.params?.tab || 'Pending Arrivals';
    
    let allLogs = [
      {
        id: '1',
        category: 'safari',
        booking_time: '10:00 AM',
        visitor_name: 'John Doe',
        guests_count: 4,
        status: 'checked_in',
        ticket_id: 'S-123456'
      },
      {
        id: '2',
        category: 'tourist',
        booking_time: '11:15 AM',
        visitor_name: 'Rahul Sharma',
        guests_count: 2,
        status: 'pending',
        ticket_id: 'T-987654'
      },
      {
        id: '3',
        category: 'safari',
        booking_time: '12:30 PM',
        visitor_name: 'Priya Patel',
        guests_count: 6,
        status: 'checked_out',
        ticket_id: 'S-555555'
      },
      {
        id: '4',
        category: 'tourist',
        booking_time: '01:00 PM',
        visitor_name: 'Vikram Singh',
        guests_count: 1,
        status: 'pending',
        ticket_id: 'T-112233'
      }
    ];

    if (tab === 'today') {
      allLogs = allLogs.filter(log => log.status === 'pending');
    } else {
      allLogs = allLogs.filter(log => log.status === 'checked_in' || log.status === 'checked_out');
    }

    return [200, {
      data: allLogs,
      meta: {
        current_page: 1,
        last_page: 1,
        total: allLogs.length
      }
    }];
  });

  // 2. Scanner Verification API (/v1/verify)
  mock.onPost(/\/verify/).reply((config) => {
    const data = JSON.parse(config.data);
    return [200, {
      data: {
        ticket_id: data.code || 'S-123456',
        visitor_name: 'Jane Smith',
        category: 'safari',
        access_state: 'pending' // Just arrived at the gate
      }
    }];
  });

  // 3. Check-In & Check-Out APIs
  mock.onPost(/\/check-in/).reply(200, { success: true, message: 'Check-in recorded.' });
  mock.onPost(/\/check-out/).reply(200, { success: true, message: 'Check-out recorded.' });

  // 4. Staff Roster API (/v1/staff/roster)
  mock.onGet(/\/staff\/roster/).reply(200, {
    data: [
      { id: '1', title: 'Check East Gate Fence', status: 'Assigned Tasks', time: '08:00 AM' },
      { id: '2', title: 'Verify Safari Roster', status: 'Assigned Tasks', time: '09:30 AM' },
      { id: '3', title: 'Patrol River Bank', status: 'Past Tasks', time: 'Yesterday' },
      { id: '4', title: 'Restock First Aid', status: 'Assigned Tasks', time: '14:00 PM' },
      { id: '5', title: 'Weekly Report Submission', status: 'Past Tasks', time: 'Last Week' },
    ]
  });

  // 5. Update Task Status API (/v1/staff/tasks/{id}/status)
  mock.onPatch(/\/staff\/tasks\/\d+\/status/).reply(200, { success: true, message: 'Task updated.' });

  // 6. Submit Leave API (/v1/staff/leave)
  mock.onPost(/\/staff\/leave/).reply(200, { success: true, message: 'Leave submitted successfully.' });

  // 7. Payslips API (/v1/staff/my-payslips)
  mock.onGet(/\/staff\/my-payslips/).reply(200, {
    totalEarnings: 24500,
    totalMonths: 14,
    avgMonthly: 1750
  });

  console.log('Mock API Interceptor is Active! Intercepting all /v1/ requests.');
};
