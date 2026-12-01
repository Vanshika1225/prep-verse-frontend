import {
  createApi,
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";

import type {
  ApiResponse,
  CreateFolderPayload,
  CreateItemPayload,
  GetItemsParams,
  ItemsApiResponse,
  NotesFolder,
  NotesItem,
  NotesOverviewData,
  NotesResource,
  UpdateFolderPayload,
} from "@/pages/NotesAndDocs/notesDocs.types";
import { logout as logoutAction } from "@/redux/slices/authSlice";
import { getAccessToken, setAccessToken, clearAuth } from "@/utils/authMethods";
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
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

const baseQueryWithReauth: BaseQueryFn<
  FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const result = await rawBaseQuery(args, api, extraOptions);

  if (result.error?.status !== 401) {
    return result;
  }

  const refreshResult = await rawBaseQuery(
    {
      url: "/api/auth/refresh-token",
      method: "POST",
    },
    api,
    extraOptions,
  );

  if (refreshResult.data) {
    const { accessToken } = (refreshResult.data as RefreshTokenResponse).data;
    setAccessToken(accessToken);
    return rawBaseQuery(args, api, extraOptions);
  }

  clearAuth();
  api.dispatch(logoutAction());
  window.location.href = "/login";
  return result;
};

export const notesDocsApi = createApi({
  reducerPath: "notesDocsApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["NotesOverview", "NotesFolders", "NotesItems", "NotesResources"],

  endpoints: (builder) => ({
    getOverview: builder.query<ApiResponse<NotesOverviewData>, void>({
      query: () => ({
        url: "/api/notes-docs/overview",
        method: "GET",
      }),
      providesTags: ["NotesOverview"],
      onQueryStarted: onQueryStartedDefault as never,
    }),

    getFolders: builder.query<
      ApiResponse<NotesFolder[]>,
      { favorite?: boolean } | void
    >({
      query: (params) => ({
        url: "/api/notes-docs/folders",
        method: "GET",
        params:
          params?.favorite !== undefined
            ? { favorite: String(params.favorite) }
            : {},
      }),
      providesTags: ["NotesFolders"],
      onQueryStarted: onQueryStartedDefault as never,
    }),

    createFolder: builder.mutation<
      ApiResponse<NotesFolder>,
      CreateFolderPayload
    >({
      query: (body) => ({
        url: "/api/notes-docs/folders",
        method: "POST",
        body,
      }),
      invalidatesTags: ["NotesFolders", "NotesOverview"],
      onQueryStarted: onMutationStartedDefault as never,
    }),

    updateFolder: builder.mutation<
      ApiResponse<NotesFolder>,
      { id: string; data: UpdateFolderPayload }
    >({
      query: ({ id, data }) => ({
        url: `/api/notes-docs/folders/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["NotesFolders", "NotesOverview"],
      onQueryStarted: onMutationStartedDefault as never,
    }),

    deleteFolder: builder.mutation<ApiResponse<{ id: string }>, string>({
      query: (id) => ({
        url: `/api/notes-docs/folders/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["NotesFolders", "NotesItems", "NotesOverview"],
      onQueryStarted: onMutationStartedDefault as never,
    }),

    getItems: builder.query<ItemsApiResponse, GetItemsParams | void>({
      query: (params) => ({
        url: "/api/notes-docs/items",
        method: "GET",
        params: params ?? {},
      }),
      providesTags: ["NotesItems"],
      onQueryStarted: onQueryStartedDefault as never,
    }),

    createItem: builder.mutation<ApiResponse<NotesItem>, CreateItemPayload>({
      query: (body) => ({
        url: "/api/notes-docs/items",
        method: "POST",
        body,
      }),
      invalidatesTags: ["NotesItems", "NotesFolders", "NotesOverview"],
      onQueryStarted: onMutationStartedDefault as never,
    }),

    uploadItem: builder.mutation<ApiResponse<NotesItem>, FormData>({
      query: (formData) => ({
        url: "/api/notes-docs/items/upload",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["NotesItems", "NotesFolders", "NotesOverview"],
      onQueryStarted: onMutationStartedDefault as never,
    }),

    trashItem: builder.mutation<ApiResponse<{ id: string }>, string>({
      query: (id) => ({
        url: `/api/notes-docs/items/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["NotesItems", "NotesFolders", "NotesOverview"],
      onQueryStarted: onMutationStartedDefault as never,
    }),

    updateItem: builder.mutation<
      ApiResponse<NotesItem>,
      {
        id: string;
        data: Partial<CreateItemPayload> & { isFavorite?: boolean };
      }
    >({
      query: ({ id, data }) => ({
        url: `/api/notes-docs/items/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["NotesItems", "NotesFolders", "NotesOverview"],
      onQueryStarted: onMutationStartedDefault as never,
    }),

    restoreItem: builder.mutation<ApiResponse<NotesItem>, string>({
      query: (id) => ({
        url: `/api/notes-docs/items/${id}/restore`,
        method: "PATCH",
      }),
      invalidatesTags: ["NotesItems", "NotesFolders", "NotesOverview"],
      onQueryStarted: onMutationStartedDefault as never,
    }),

    deleteItemForever: builder.mutation<ApiResponse<{ id: string }>, string>({
      query: (id) => ({
        url: `/api/notes-docs/items/${id}/permanent`,
        method: "DELETE",
      }),
      invalidatesTags: ["NotesItems", "NotesFolders", "NotesOverview"],
      onQueryStarted: onMutationStartedDefault as never,
    }),

    getResources: builder.query<
      ApiResponse<NotesResource[]>,
      { search?: string; limit?: number } | void
    >({
      query: (params) => ({
        url: "/api/notes-docs/resources",
        method: "GET",
        params: params ?? {},
      }),
      providesTags: ["NotesResources"],
      onQueryStarted: onQueryStartedDefault as never,
    }),

    downloadResource: builder.query<ApiResponse<{ url: string }>, string>({
      query: (id) => ({
        url: `/api/notes-docs/resources/${id}/download`,
        method: "GET",
      }),
      onQueryStarted: onQueryStartedDefault as never,
    }),
  }),
});

export const {
  useGetOverviewQuery,
  useGetFoldersQuery,
  useCreateFolderMutation,
  useUpdateFolderMutation,
  useDeleteFolderMutation,
  useGetItemsQuery,
  useCreateItemMutation,
  useUploadItemMutation,
  useUpdateItemMutation,
  useTrashItemMutation,
  useRestoreItemMutation,
  useDeleteItemForeverMutation,
  useGetResourcesQuery,
  useLazyDownloadResourceQuery,
} = notesDocsApi;
