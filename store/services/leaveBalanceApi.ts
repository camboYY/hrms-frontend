// store/leaveBalanceApi.ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RootState } from "../index";

interface LeaveBalance {
  id?: number;
  employeeId: number;
  leaveTypeId: number;
  allocatedDays?: number;
  usedDays?: number;
  remainingDays?: number;
}

export const leaveBalanceApi = createApi({
  reducerPath: "leaveBalanceApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${process.env.NEXT_PUBLIC_BASE_PUBLIC_API_URL}`,
    prepareHeaders(headers, { getState }) {
      const token = (getState() as RootState).auth.accessToken;
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }), // adjust if needed
  tagTypes: ["LeaveBalance"],
  endpoints: (builder) => ({
    getLeaveBalances: builder.query<
      { content: LeaveBalance[]; totalElements: number },
      { page?: number; size?: number }
    >({
      query: ({ page = 0, size = 10 }) =>
        `/leave-balances?page=${page}&size=${size}`,
      providesTags: ["LeaveBalance"],
    }),
    getLeaveABalance: builder.query<LeaveBalance, number>({
      query: (id) => `/leave-balances/${id}`,
    }),
    createLeaveBalance: builder.mutation<LeaveBalance, LeaveBalance>({
      query: (body) => ({
        url: "/leave-balances",
        method: "POST",
        body,
      }),
      invalidatesTags: ["LeaveBalance"],
    }),
    updateLeaveBalance: builder.mutation<
      LeaveBalance,
      { id: number; data: LeaveBalance }
    >({
      query: ({ id, data }) => ({
        url: `/leave-balances/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["LeaveBalance"],
    }),
    deleteLeaveBalance: builder.mutation<void, number>({
      query: (id) => ({
        url: `/leave-balances/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["LeaveBalance"],
    }),
  }),
});

export const {
  useGetLeaveBalancesQuery,
  useGetLeaveABalanceQuery,
  useCreateLeaveBalanceMutation,
  useUpdateLeaveBalanceMutation,
  useDeleteLeaveBalanceMutation,
} = leaveBalanceApi;
