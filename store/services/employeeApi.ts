import { EmployeeDTO, LeaveRequestDTO, PagedResponse } from "@/app/types";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RootState } from "../index";

export const employeeApi = createApi({
  reducerPath: "employeeApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${process.env.NEXT_PUBLIC_BASE_PUBLIC_API_URL}/employees`, // adjust your gateway or service port
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.accessToken;
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ["Employees"],
  endpoints: (builder) => ({
    listEmployees: builder.query<
      PagedResponse<EmployeeDTO>,
      { page?: number; size?: number; status?: string }
    >({
      query: ({ page = 0, size = 10, status }) => {
        const params = new URLSearchParams({
          page: String(page),
          size: String(size),
        });
        if (status) params.append("status", status);
        return `?${params.toString()}`;
      },
      providesTags: ["Employees"],
    }),
    getEmployee: builder.query<EmployeeDTO, number>({
      query: (id) => `/${id}`,
    }),
    createEmployee: builder.mutation<EmployeeDTO, EmployeeDTO>({
      query: (body) => ({
        url: "",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Employees"],
    }),
    updateEmployee: builder.mutation<
      EmployeeDTO,
      { id: number; data: EmployeeDTO }
    >({
      query: ({ id, data }) => ({
        url: `/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Employees"],
    }),
    deleteEmployee: builder.mutation<void, number>({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Employees"],
    }),
    // ✅ New endpoint for employee count
    countEmployees: builder.query<number, void>({
      query: () => `/count`,
      providesTags: ["Employees"],
    }),
    // 🔍 Search employees by name or position
    searchEmployees: builder.query<EmployeeDTO[], string>({
      query: (query) => `/search?query=${encodeURIComponent(query)}`,
      providesTags: ["Employees"],
    }),

    // 👇 NEW ENDPOINT for fetching employees by manager
    getEmployeesByManager: builder.query<LeaveRequestDTO[], number>({
      query: (managerId) => `/${managerId}/pending-leaves`,
      providesTags: ["Employees"],
    }),
  }),
});

export const {
  useListEmployeesQuery,
  useGetEmployeeQuery,
  useCreateEmployeeMutation,
  useUpdateEmployeeMutation,
  useDeleteEmployeeMutation,
  useCountEmployeesQuery,
  useSearchEmployeesQuery,
  useGetEmployeesByManagerQuery,
} = employeeApi;
