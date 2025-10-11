import { AuthUser } from "@/app/types";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { LoginResponse, RootState } from "../index";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_BASE_PUBLIC_API_URL + "/auth",
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.accessToken;
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }), // ✅ adjust API URL
  endpoints: (builder) => ({
    register: builder.mutation<
      { message: string; id: number },
      { username: string; password: string; roles: string; email: string }
    >({
      query: (body) => ({
        url: "/register",
        method: "POST",
        body,
      }),
    }),
    refreshToken: builder.mutation<
      { accessToken: string; refreshToken: string },
      LoginResponse
    >({
      query: (body) => ({
        url: "/refresh",
        method: "POST",
        body,
      }),
    }),

    searchUsers: builder.query<AuthUser[], string>({
      query: (query) => `/search?query=${query}`,
    }),
    // ✅ Reset Password mutation
    resetPassword: builder.mutation<
      { message: string },
      { username: string; newPassword: string }
    >({
      query: (body) => ({
        url: "/reset-password",
        method: "POST",
        body,
      }),
    }),
    changeUserRoles: builder.mutation<
      string, // response type
      { userId: number; newRoles: string[] } // request payload
    >({
      query: ({ userId, newRoles }) => ({
        url: "/change-roles",
        method: "PUT",
        body: {
          userId,
          newRoles,
        },
      }),
    }),
  }),
});

export const {
  useRegisterMutation,
  useRefreshTokenMutation,
  useResetPasswordMutation,
  useChangeUserRolesMutation,
  useSearchUsersQuery,
} = authApi;
