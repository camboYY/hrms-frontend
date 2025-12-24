import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RootState } from "..";
export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number; // current page
}

export interface PayrollItemDTO {
  id?: number;
  name: string;
  amount: number;
  type: "ALLOWANCE" | "DEDUCTION";
  payrollId: number;
  createdAt?: string;
}

export interface PayrollDTO {
  id: number;
  employeeId: number;
  payrollMonth: string; // ISO date (yyyy-MM-dd)
  grossSalary: number;
  tax: number;
  nssf: number;
  netSalary: number;
  status: "DRAFT" | "PAID";
  createdAt: string; // ISO datetime
  items: PayrollItemDTO[];
}

export const payrollApi = createApi({
  reducerPath: "payrollApi",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_BASE_PUBLIC_API_URL, // your backend
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.accessToken;
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Payroll"],
  endpoints: (builder) => ({
    generatePayroll: builder.mutation<
      PayrollDTO,
      { employeeId: number; payrollMonth: string }
    >({
      query: (body) => ({
        url: "/payrolls/generate",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Payroll"],
    }),

    getPayslip: builder.query<
      PayrollDTO,
      { employeeId: number; month: string }
    >({
      query: ({ employeeId, month }) =>
        `/payrolls/payslip?employeeId=${employeeId}&month=${month}`,
      providesTags: ["Payroll"],
    }),

    addPayrollItems: builder.mutation<
      PayrollDTO,
      { payrollId: number; items: PayrollItemDTO[] }
    >({
      query: ({ payrollId, items }) => ({
        url: `/payrolls/${payrollId}/items`,
        method: "POST",
        body: items,
      }),
      invalidatesTags: ["Payroll"],
    }),

    payPayroll: builder.mutation<PayrollDTO, number>({
      query: (payrollId) => ({
        url: `/payrolls/${payrollId}/pay`,
        method: "POST",
      }),
      invalidatesTags: ["Payroll"],
    }),
    getPayrollsByMonth: builder.query<
      PageResponse<PayrollDTO>,
      { month: string; page: number; size: number }
    >({
      query: ({ month, page, size }) =>
        `/payrolls?month=${month}&page=${page}&size=${size}`,
      providesTags: ["Payroll"],
    }),
  }),
});

export const {
  useGeneratePayrollMutation,
  useGetPayslipQuery,
  useAddPayrollItemsMutation,
  usePayPayrollMutation,
  useGetPayrollsByMonthQuery,
} = payrollApi;
