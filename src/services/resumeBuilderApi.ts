import {
  createApi,
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";

import type { ApiResponse, ResumeData } from "@/pages/ResumeBuilder/types";
import { logout as logoutAction } from "@/redux/slices/authSlice";
import { clearAuth, getAccessToken, setAccessToken } from "@/utils/authMethods";
import {
  onMutationStartedDefault,
  onQueryStartedDefault,
} from "@/utils/serviceUtility";

const apiUrl = (import.meta.env["VITE_API_URL"] as string | undefined) ?? "";

interface RefreshTokenResponse {
  data: {
    accessToken: string;
  };
}

const rawBaseQuery = fetchBaseQuery({
  baseUrl: apiUrl,
  credentials: "include",
  prepareHeaders: (headers) => {
    const token = getAccessToken();
    if (token) headers.set("Authorization", `Bearer ${token}`);
    return headers;
  },
});

const baseQueryWithReauth: BaseQueryFn<
  FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const result = await rawBaseQuery(args, api, extraOptions);
  if (result.error?.status !== 401) return result;

  const refreshResult = await rawBaseQuery(
    { url: "/api/auth/refresh-token", method: "POST" },
    api,
    extraOptions,
  );

  if (refreshResult.data) {
    const { accessToken } = refreshResult.data as RefreshTokenResponse["data"];
    setAccessToken(accessToken);
    return rawBaseQuery(args, api, extraOptions);
  }

  clearAuth();
  api.dispatch(logoutAction());
  window.location.href = "/login";
  return result;
};

export const resumeBuilderApi = createApi({
  reducerPath: "resumeBuilderApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Resume"],
  endpoints: (builder) => ({
    getResume: builder.query<ApiResponse<ResumeData | null>, void>({
      query: () => ({ url: "/api/resume-builder" }),
      providesTags: ["Resume"],
      onQueryStarted: onQueryStartedDefault,
    }),
    saveResume: builder.mutation<ApiResponse<ResumeData>, Partial<ResumeData>>({
      query: (body) => ({
        url: "/api/resume-builder",
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Resume"],
      onQueryStarted: onMutationStartedDefault,
    }),
  }),
});

export const { useGetResumeQuery, useSaveResumeMutation } = resumeBuilderApi;
