# Sub-Beat Officer (SBO) Dashboard

## Feature Overview
The Sub-Beat Officer (SBO) Dashboard is the primary interface for managing and monitoring field operations in a designated beat (e.g., Northern Range). It provides role-specific functionality including live patrol tracking, emergency alerts, task assignment, and leave approvals.

## Components
- **`SBODashboard.tsx`**: The main Bottom Tab Navigator housing the SBO screens.
- **`SBOHomeScreen.tsx`**: Displays active patrols and SOS alerts.
- **`SBOTasksScreen.tsx`**: Lists active assignments, allows marking tasks complete, and assigning new tasks.
- **`SBOApprovalsScreen.tsx`**: Lists pending leave requests from staff and provides approve/reject actions.
- **`SBOProfileScreen.tsx`**: User settings and profile management for the SBO.

## Database Entities & API
The feature relies on the `sboApi` service (`src/services/sboApi.ts`), integrating with the following standard REST endpoints:
- `GET /sbo/dashboard/stats`: Retrieves active patrols and SOS alerts.
- `GET /sbo/tasks`: Fetches all assigned staff tasks.
- `POST /sbo/tasks`: Assigns a new task to a staff member.
- `PATCH /sbo/tasks/{id}/status`: Updates the status of an existing task (e.g., to "Completed").
- `GET /sbo/leave-requests`: Retrieves all leave requests for the SBO's jurisdiction.
- `POST /sbo/leave-requests/{id}/approve`: Approves a specific leave request.
- `POST /sbo/leave-requests/{id}/reject`: Rejects a specific leave request.

## Business Logic
1. **Dynamic Data Fetching**: Screens fetch their initial data in a `useEffect` hook via the `sboApi` on mount.
2. **Graceful Fallback**: If network requests fail (e.g., due to endpoint mismatches or server downtime), the app logs the error and gracefully falls back to displaying local fallback data or empty states to prevent a crash.
3. **Local State Update**: On executing actions like approving a leave or assigning a task, the UI responds optimistically by updating the local state to provide immediate feedback to the user.
