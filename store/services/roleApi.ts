import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookie from "js-cookie";
import type { Permission } from "./permissionApi";

export interface Role {
  id: number;
  name: string;
  permissions: Permission[];
}

export interface RoleRequest {
  name: string;
}

export const roleApi = createApi({
  reducerPath: "roleApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${process.env.NEXT_PUBLIC_BASE_PUBLIC_API_URL}`,
    prepareHeaders: (headers) => {
      const token = Cookie.get("accessToken");
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }), // adjust
  tagTypes: ["Role"],
  endpoints: (builder) => ({
    getRoles: builder.query<Role[], void>({
      query: () => "/roles",
      providesTags: ["Role"],
    }),
    createRole: builder.mutation<Role, RoleRequest>({
      query: (body) => ({
        url: "/roles",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Role"],
    }),
    assignPermission: builder.mutation<
      Role,
      { roleId: number; permissionId: number }
    >({
      query: ({ roleId, permissionId }) => ({
        url: `/roles/${roleId}/permissions`,
        method: "POST",
        body: { permissionId },
      }),
      invalidatesTags: ["Role"],
    }),
    removePermission: builder.mutation<
      Role,
      { roleId: number; permId: number }
    >({
      query: ({ roleId, permId }) => ({
        url: `/roles/${roleId}/permissions/${permId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Role"],
    }),
    assignPermissionsBatch: builder.mutation<
      Role,
      { roleId: number; permissionIds: number[] }
    >({
      query: ({ roleId, permissionIds }) => ({
        url: `/roles/${roleId}/permissions/batch`,
        method: "POST",
        body: permissionIds.map((id) => ({ permissionId: id })),
      }),
      invalidatesTags: ["Role"],
    }),
    deleteRole: builder.mutation<void, number>({
      query: (id) => ({
        url: `/roles/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Role"],
    }),
  }),
});

export const {
  useGetRolesQuery,
  useCreateRoleMutation,
  useAssignPermissionMutation,
  useRemovePermissionMutation,
  useAssignPermissionsBatchMutation,
  useDeleteRoleMutation,
} = roleApi;
