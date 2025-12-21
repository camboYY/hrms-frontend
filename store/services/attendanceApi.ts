export interface AttendanceResponse {
  id: number;
  date: string;
  checkInTime: string | null;
  checkOutTime: string | null;
  status: "PRESENT" | "ABSENT" | "LEAVE";
  note?: string;
  location?: string;
}

export interface CheckInRequest {
  note?: string;
  location?: string;
}

export interface CheckOutRequest {
  note?: string;
}

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RootState } from "..";

export const attendanceApi = createApi({
  reducerPath: "attendanceApi",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_BASE_PUBLIC_API_URL, // API Gateway
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.accessToken;
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Attendance"], // ✅ ADD THIS

  endpoints: (builder) => ({
    getMyAttendance: builder.query<
      AttendanceResponse[],
      { from: string; to: string }
    >({
      query: ({ from, to }) => `/attendances/me?from=${from}&to=${to}`,
      providesTags: ["Attendance"], // ✅ PROVIDES
    }),
    checkIn: builder.mutation<AttendanceResponse, CheckInRequest>({
      query: (data) => ({
        url: `/attendances/check-in`, // Replace dynamically if needed
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Attendance"], // ✅ INVALIDATE
    }),
    checkOut: builder.mutation<AttendanceResponse, CheckOutRequest>({
      query: (data) => ({
        url: `/attendances/check-out`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Attendance"], // ✅ INVALIDATE
    }),
  }),
});

export const {
  useGetMyAttendanceQuery,
  useCheckInMutation,
  useCheckOutMutation,
} = attendanceApi;
