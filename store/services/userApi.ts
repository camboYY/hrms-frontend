import {
  AuthUser,
  AuthUserRequest,
  UserProfile,
  UserProfileRequest,
  UserProfileResponse,
} from "@/app/types";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RootState } from "../index";

export const userApi = createApi({
  reducerPath: "userApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${process.env.NEXT_PUBLIC_BASE_PUBLIC_API_URL}/users`,
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.accessToken;
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    // ✅ get profile mutation

    getProfile: builder.query<UserProfile, void>({
      query: () => "/me",
    }),
    createUserProfile: builder.mutation<
      UserProfileResponse,
      UserProfileRequest
    >({
      query: (body) => ({
        url: "",
        method: "POST",
        body,
      }),
    }),
    getAllUsers: builder.query<
      UserProfileResponse,
      { page?: number; size?: number }
    >({
      query: ({ page = 0, size = 10 }) => `?page=${page}&size=${size}`,
    }),
    assignRole: builder.mutation<AuthUser, { userId: number; roleId: number }>({
      query: ({ userId, roleId }) => ({
        url: `/${userId}/roles`,
        method: "POST",
        body: { roleId },
      }),
    }),
    unassignRole: builder.mutation<
      AuthUser,
      { userId: number; roleId: number }
    >({
      query: ({ userId, roleId }) => ({
        url: `/${userId}/roles/${roleId}`,
        method: "DELETE", // or DELETE if backend accepts body
      }),
    }),
    createUser: builder.mutation<AuthUser, AuthUserRequest>({
      query: (body) => ({
        url: "",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useGetProfileQuery,
  useCreateUserProfileMutation,
  useGetAllUsersQuery,
  useAssignRoleMutation,
  useUnassignRoleMutation,
  useCreateUserMutation,
} = userApi;
