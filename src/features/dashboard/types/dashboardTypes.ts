export type RecentRequestDto = {
  id: string;
  requestNumber: string;
  requestType: "LEAVE" | "ATTENDANCE_ADJUSTMENT" | "OVERTIME";
  requesterName?: string | null;
  requestDate?: string | null;
  status: string;
};

export type PendingApprovalByModuleDto = {
  sourceModule: string;
  totalPending: number;
};

export type EmployeeDashboardDto = {
  profileSummary: {
    employeeId: string;
    employeeNumber: string;
    fullName: string;
    positionName?: string | null;
    orgUnitName?: string | null;
    branchName?: string | null;
  };
  todayAttendance: {
    attendanceDate: string;
    status: string;
    clockInTime?: string | null;
    clockOutTime?: string | null;
    lateMinutes: number;
    earlyLeaveMinutes: number;
    workMinutes: number;
  };
  leaveBalance: {
    annualLeaveRemaining: number;
    annualLeaveUsed: number;
    annualLeaveEntitled: number;
  };
  requestSummary: {
    pendingLeaveRequests: number;
    pendingAttendanceAdjustments: number;
    pendingOvertimeRequests: number;
  };
  approvalSummary: {
    pendingApprovals: number;
  };
  notificationSummary: {
    unreadCount: number;
  };
  recentRequests: RecentRequestDto[];
};

export type ManagerDashboardDto = {
  teamSummary: {
    totalTeamMembers: number;
    presentToday: number;
    lateToday: number;
    absentToday: number;
    onLeaveToday: number;
  };
  approvalSummary: {
    pendingApprovals: number;
    pendingLeaveApprovals: number;
    pendingAttendanceAdjustmentApprovals: number;
    pendingOvertimeApprovals: number;
  };
  recentTeamRequests: RecentRequestDto[];
  notificationSummary: {
    unreadCount: number;
  };
};

export type HrDashboardDto = {
  employeeSummary: {
    activeEmployees: number;
    newJoinersThisMonth: number;
    inactiveThisMonth: number;
  };
  attendanceSummary: {
    attendanceDate: string;
    presentToday: number;
    lateToday: number;
    absentToday: number;
    onLeaveToday: number;
    noShiftToday: number;
    noCalendarToday: number;
  };
  leaveSummary: {
    pendingLeaveRequests: number;
    approvedLeaveRequestsThisMonth: number;
    employeesOnLeaveToday: number;
  };
  overtimeSummary: {
    pendingOvertimeRequests: number;
    approvedOvertimeRequestsThisMonth: number;
    totalApprovedOvertimeMinutesThisMonth: number;
  };
  approvalSummary: {
    totalPendingApprovals: number;
    pendingByModule: PendingApprovalByModuleDto[];
  };
  notificationSummary: {
    unreadCount: number;
  };
};