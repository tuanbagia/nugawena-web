export interface EmployeeListItem {
  id: string;
  employeeNumber: string;
  fullName: string;
  positionName: string;
  orgUnitName: string;
  branchName: string;
  status: string;
}

export interface EmployeeListResponse {
  items: EmployeeListItem[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface EmployeeDetail {
  id: string;
  employeeNumber: string;
  personId: string;
  fullName: string;
  preferredName: string | null;
  gender: string;
  birthPlace: string | null;
  birthDate: string | null;
  joinDate: string;
  employmentStatus: string;
  email: string | null;
  phoneNumber: string | null;
  status: string;
  
  // Assignment
  assignmentId: string | null;
  companyId: string | null;
  companyName: string | null;
  branchId: string | null;
  branchName: string | null;
  orgUnitId: string | null;
  orgUnitName: string | null;
  positionId: string | null;
  positionName: string | null;
  jobLevelId: string | null;
  jobLevelName: string | null;
  gradeId: string | null;
  gradeName: string | null;
  superiorEmployeeId: string | null;
  superiorEmployeeName: string | null;
}

export interface CreateEmployeeRequest {
  fullName: string;
  preferredName?: string;
  gender: string;
  birthPlace?: string;
  birthDate?: string; // YYYY-MM-DD
  email?: string;
  phoneNumber?: string;
  
  employeeNumber?: string;
  joinDate: string; // YYYY-MM-DD
  employmentStatus: string; // PERMANENT, CONTRACT, PROBATION

  companyId: string;
  branchId: string;
  orgUnitId: string;
  positionId: string;
  jobLevelId: string;
  gradeId: string;
  superiorEmployeeId?: string;
  effectiveStartDate: string; // YYYY-MM-DD
}
