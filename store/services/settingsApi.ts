// app/services/settingsApi.ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const settingsApi = createApi({
  reducerPath: "settingsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:8080/" }), // ✅ adjust per your API Gateway
  tagTypes: ["Payroll", "Personal", "SystemConfig"],
  endpoints: (builder) => ({
    // ===== Personal =====
    getPersonalSettings: builder.query<any, void>({
      query: () => "/settings/personal",
      providesTags: ["Personal"],
    }),
    updatePersonalSettings: builder.mutation<any, Partial<any>>({
      query: (body) => ({
        url: "/settings/personal",
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Personal"],
    }),

    // ===== Payroll =====
    getPayroll: builder.query<any, void>({
      query: () => "/admin/payroll",
      providesTags: ["Payroll"],
    }),
    updatePayroll: builder.mutation<any, Partial<any>>({
      query: (body) => ({
        url: "/admin/payroll",
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Payroll"],
    }),
    getSystemConfig: builder.query<any, void>({
      query: () => "/admin/system-config",
      providesTags: ["SystemConfig"],
    }),
    updateSystemConfig: builder.mutation<any, Partial<any>>({
      query: (body) => ({
        url: "/admin/system-config",
        method: "PUT",
        body,
      }),
      invalidatesTags: ["SystemConfig"],
    }),
  }),
});

export const {
  useGetPersonalSettingsQuery,
  useUpdatePersonalSettingsMutation,

  useGetPayrollQuery,
  useUpdatePayrollMutation,
  useGetSystemConfigQuery,
  useUpdateSystemConfigMutation,
} = settingsApi;
