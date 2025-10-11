// src/features/leaveTypeSetting/leaveTypeSettingApi.ts
import { PagedResponse } from "@/app/types";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RootState } from "../index";

export interface LeaveTypeSettingRequest {
  name: string;
  maxDaysPerYear: number;
  carryForwardAllowed: boolean;
  requiresApproval: boolean;
}

export interface LeaveTypeSettingResponse extends LeaveTypeSettingRequest {
  id: number;
}

export const leaveTypeSettingApi = createApi({
  reducerPath: "leaveTypeSettingApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${process.env.NEXT_PUBLIC_BASE_PUBLIC_API_URL}/leave-types`,
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.accessToken;
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["LeaveTypeSetting"],
  endpoints: (builder) => ({
    getLeaveTypeSettings: builder.query<
      PagedResponse<LeaveTypeSettingResponse>,
      { leaveType?: string; page?: number; size?: number }
    >({
      query: ({ leaveType = "", page = 0, size = 10 }) =>
        `?name=${leaveType}&page=${page}&size=${size}`,
      providesTags: (result) =>
        result
          ? [
              ...result.content.map(({ id }) => ({
                type: "LeaveTypeSetting" as const,
                id,
              })),
              { type: "LeaveTypeSetting", id: "LIST" },
            ]
          : [{ type: "LeaveTypeSetting", id: "LIST" }],
    }),

    getLeaveTypeSettingById: builder.query<LeaveTypeSettingResponse, number>({
      query: (id) => `/${id}`,
    }),

    createLeaveTypeSetting: builder.mutation<
      LeaveTypeSettingResponse,
      LeaveTypeSettingRequest
    >({
      query: (body) => ({
        url: "",
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "LeaveTypeSetting", id: "LIST" }],
    }),

    updateLeaveTypeSetting: builder.mutation<
      LeaveTypeSettingResponse,
      { id: number; data: LeaveTypeSettingRequest }
    >({
      query: ({ id, data }) => ({
        url: `/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (res, err, { id }) => [
        { type: "LeaveTypeSetting", id },
        { type: "LeaveTypeSetting", id: "LIST" },
      ],
    }),

    deleteLeaveTypeSetting: builder.mutation<void, number>({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "LeaveTypeSetting", id: "LIST" }],
    }),
  }),
});

export const {
  useGetLeaveTypeSettingsQuery,
  useGetLeaveTypeSettingByIdQuery,
  useCreateLeaveTypeSettingMutation,
  useUpdateLeaveTypeSettingMutation,
  useDeleteLeaveTypeSettingMutation,
} = leaveTypeSettingApi;
