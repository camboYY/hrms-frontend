// features/departments/departmentApi.ts
import { PagedResponse } from "@/app/types";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RootState } from "../index";

// DTOs
export interface DepartmentDTO {
  id: number;
  name: string;
  description?: string;
  parentId?: number | null;
}

export interface CreateDepartmentRequest {
  name: string;
  description?: string;
  parentId?: number | null;
}

export const departmentApi = createApi({
  reducerPath: "departmentApi",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_BASE_PUBLIC_API_URL + "/departments",
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.accessToken;
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ["Departments"],
  endpoints: (builder) => ({
    listDepartments: builder.query<
      PagedResponse<DepartmentDTO>,
      { page: number; size: number }
    >({
      query: ({ page, size }) => `/all?page=${page}&size=${size}`,
      providesTags: ["Departments"],
    }),
    getDepartment: builder.query<DepartmentDTO, number>({
      query: (id) => `/${id}`,
    }),
    createDepartment: builder.mutation<
      { message: string },
      CreateDepartmentRequest
    >({
      query: (body) => ({
        url: "/",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Departments"],
    }),
    updateDepartment: builder.mutation<
      { message: string },
      { id: number; data: CreateDepartmentRequest }
    >({
      query: ({ id, data }) => ({
        url: `/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Departments"],
    }),
    deleteDepartment: builder.mutation<{ message: string }, number>({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Departments"],
    }),
  }),
});

export const {
  useListDepartmentsQuery,
  useGetDepartmentQuery,
  useCreateDepartmentMutation,
  useUpdateDepartmentMutation,
  useDeleteDepartmentMutation,
} = departmentApi;
