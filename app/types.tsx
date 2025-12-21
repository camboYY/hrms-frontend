export interface Employee {
  id: number;
  name: string;
  position: string;
  department: string;
  email: string;
}

export interface PayrollRecord {
  id: number;
  employeeName: string;
  month: string;
  baseSalary: number;
  deductions: number;
  netPay: number;
}

export interface UserProfile {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  status: string;
  roles: string[];
  authUserId: number;
}

export interface AuthUser {
  id: number;
  username: string;
  email: string;
  status: string;
  roles: Role[];
}

export interface AuthUserRequest {
  username: string;
  email: string;
  status: string;
  password: string;
}

export type Role = {
  id: number;
  name: string;
  permissions: Permission[];
};

export type Permission = {
  id: number;
  name: string;
};

export type UserProfileRequest = {
  authUserId: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  roles: string;
};

export interface UserProfileResponse {
  content: AuthUser[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  last: boolean;
}

export interface EmployeeDTO {
  id?: number;
  employeeCode: string;
  firstName: string;
  lastName: string;
  gender?: string;
  dob?: string;
  maritalStatus?: string;
  hireDate?: string;
  jobTitle?: string;
  departmentName?: string;
  managerName?: string;
  positionName?: string;
  userId: number;
  departmentId?: number;
  positionId?: number;
  managerId?: number;
  status: "ACTIVE" | "INACTIVE" | "SUSPENDED";
}

export type EmployeeForm = {
  employeeCode: string;
  fullName: string;
  department: string;
  position: string;
  joinDate: string;
  salary: number;
  email: string;
  phone: string;
  username?: string;
  managerId?: number;
};

export enum LeaveStatus {
  PENDING = "PENDING",
  APPROVED = "APPROVED",
  REJECTED = "REJECTED",
  CANCELLED = "CANCELLED",
}

export interface LeaveRequestDTO {
  id?: number; // optional like in Java
  employeeId: number;
  leaveTypeId: number;
  startDate: string; // LocalDate → string (ISO date format)
  endDate: string;
  reason?: string;
  status?: LeaveStatus;
  approverId?: number;
  leaveTypeName?: string;
}
// types/leaveType.ts
export interface LeaveTypeSettingDTO {
  id: number;
  leaveType: string;
  maxDaysPerYear: number;
  carryForwardAllowed: boolean;
  requiresApproval: boolean;
}

export interface LeaveTypeSettingRequest {
  leaveType: string;
  maxDaysPerYear: number;
  carryForwardAllowed: boolean;
  requiresApproval: boolean;
}

/**
 * PagedResponse shape returned from backend controller.
 * Adjust field names if your backend uses different ones.
 */
export interface PagedResponse<T> {
  content: T[];
  pageNumber: number; // matches what slice expects; adapt if backend uses "pageable" or "number"
  pageSize?: number;
  totalPages: number;
  totalElements?: number;
}
