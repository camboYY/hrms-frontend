// store/apis/leaveApi.ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RootState } from "../index";

export interface LeaveResponse {
  id: number;
  employeeId: number;
  approverId?: number;
  startDate: string;
  endDate: string;
  reason?: string;
  status: string;
  leaveTypeId: number;
  leaveType?: string;
  name?: string;
}

export interface LeaveType {
  id: number;
  leaveType: string;
  description?: string;
}

export interface LeaveBalance {
  id: number;
  employeeId: number;
  leaveTypeId: number;
  allocatedDays: number;
  usedDays: number;
  remainingDays: number;
}

export const leaveApi = createApi({
  reducerPath: "leaveApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${process.env.NEXT_PUBLIC_BASE_PUBLIC_API_URL}/leaves`,
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.accessToken;
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    // --- Leave Types ---
    getLeaveTypes: builder.query<LeaveType[], void>({
      query: () => `/types`,
    }),
    createLeaveType: builder.mutation<LeaveType, Partial<LeaveType>>({
      query: (body) => ({
        url: `/types`,
        method: "POST",
        body,
      }),
    }),

    // --- Leave Requests ---
    getLeaveByEmployeeId: builder.query<LeaveResponse[], number>({
      query: (employeeId) => `/requests?employeeId=${employeeId}`,
    }),
    createLeave: builder.mutation<LeaveResponse, Partial<LeaveResponse>>({
      query: (body) => ({
        url: `/requests`,
        method: "POST",
        body,
      }),
    }),
    approveLeave: builder.mutation<
      LeaveResponse,
      { id: number; approverId: number }
    >({
      query: ({ id, approverId }) => ({
        url: `/requests/${id}/approve?approverId=${approverId}`,
        method: "POST",
      }),
    }),
    rejectLeave: builder.mutation<
      LeaveResponse,
      { id: number; approverId: number }
    >({
      query: ({ id, approverId }) => ({
        url: `/requests/${id}/reject?approverId=${approverId}`,
        method: "POST",
      }),
    }),

    // --- Manager ---
    getPendingRequestsForManager: builder.query<LeaveResponse[], number>({
      query: (id) => `/${id}/pending-leave-requests`,
    }),

    // --- Leave Balances ---
    allocateLeaveBalance: builder.mutation<LeaveBalance, Partial<LeaveBalance>>(
      {
        query: (body) => ({
          url: `/balances`,
          method: "POST",
          body,
        }),
      }
    ),
    getLeaveBalance: builder.query<
      LeaveBalance,
      { employeeId: number; leaveTypeId: number }
    >({
      query: ({ employeeId, leaveTypeId }) =>
        `/balances?employeeId=${employeeId}&leaveTypeId=${leaveTypeId}`,
    }),
    cancelLeave: builder.mutation<LeaveResponse, number>({
      query: (id) => ({
        url: `/requests/${id}/cancel`,
        method: "POST",
      }),
    }),
    getRecentLeaveRequests: builder.query<LeaveResponse[], number>({
      query: (id) => `/requests/recent?employeeId=${id}`,
    }),
  }),
});

export const {
  useGetLeaveTypesQuery,
  useCreateLeaveTypeMutation,
  useGetLeaveByEmployeeIdQuery,
  useCreateLeaveMutation,
  useApproveLeaveMutation,
  useRejectLeaveMutation,
  useGetPendingRequestsForManagerQuery,
  useAllocateLeaveBalanceMutation,
  useGetLeaveBalanceQuery,
  useCancelLeaveMutation,
  useGetRecentLeaveRequestsQuery,
} = leaveApi;
