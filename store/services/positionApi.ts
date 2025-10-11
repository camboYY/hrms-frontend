import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RootState } from "../index";

export interface PositionDTO {
  id?: number;
  title: string;
  description?: string;
  departmentId: number;
  departmentName?: string;
}

export const positionApi = createApi({
  reducerPath: "positionApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${process.env.NEXT_PUBLIC_BASE_PUBLIC_API_URL}/positions`,
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.accessToken;
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ["Positions"],
  endpoints: (builder) => ({
    listPositions: builder.query<PositionDTO[], void>({
      query: () => "",
      providesTags: ["Positions"],
    }),
    createPosition: builder.mutation<PositionDTO, PositionDTO>({
      query: (body) => ({
        url: "",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Positions"],
    }),
  }),
});

export const { useListPositionsQuery, useCreatePositionMutation } = positionApi;
