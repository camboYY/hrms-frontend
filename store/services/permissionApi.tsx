import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RootState } from "../index";

export interface Permission {
  id: number;
  name: string;
}

export interface PermissionRequest {
  name: string;
}

export const permissionApi = createApi({
  reducerPath: "permissionApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${process.env.NEXT_PUBLIC_BASE_PUBLIC_API_URL}`,
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.accessToken;
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }), // adjust base URL
  tagTypes: ["Permission"],
  endpoints: (builder) => ({
    getPermissions: builder.query<Permission[], void>({
      query: () => "/permissions",
      providesTags: ["Permission"],
    }),
    createPermission: builder.mutation<Permission, PermissionRequest>({
      query: (body) => ({
        url: "/permissions",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Permission"],
    }),
    updatePermission: builder.mutation<Permission, Permission>({
      query: ({ id, ...body }) => ({
        url: `/permissions/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Permission"],
    }),
    deletePermission: builder.mutation<void, number>({
      query: (id) => ({
        url: `/permissions/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Permission"],
    }),
  }),
});

export const {
  useGetPermissionsQuery,
  useCreatePermissionMutation,
  useUpdatePermissionMutation,
  useDeletePermissionMutation,
} = permissionApi;
