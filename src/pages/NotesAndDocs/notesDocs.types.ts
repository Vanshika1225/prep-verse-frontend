export type ItemType = "note" | "file" | "link";

export type ActivityAction =
  | "created"
  | "uploaded"
  | "updated"
  | "downloaded"
  | "deleted"
  | "restored";

export interface NotesFolder {
  _id: string;
  userId: string;
  name: string;
  parentFolderId: string | null;
  isFavorite: boolean;
  itemCount?: number | undefined;
  createdAt: string;
  updatedAt: string;
}

export interface FileMetadata {
  storedName: string;
  originalName: string;
  mimeType: string;
  size: number;
}

export interface NotesItem {
  _id: string;
  userId: string;
  folderId: string | null;
  type: ItemType;
  title: string;
  preview?: string | undefined;
  content?: string | undefined;
  linkUrl?: string | undefined;
  file?: FileMetadata | undefined;
  tags: string[];
  isFavorite: boolean;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface NotesResource {
  _id: string;
  title: string;
  description: string;
  fileType: string;
  sizeBytes: number;
  downloads: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface NotesActivity {
  _id: string;
  userId: string;
  action: ActivityAction;
  itemTitle: string;
  itemType: string;
  createdAt: string;
}

export interface NotesOverviewData {
  storage: {
    usedBytes: number;
    limitBytes: number;
    percentage: number;
  };
  stats: {
    folders: number;
    documents: number;
    favorites: number;
  };
  popularTags: { tag: string; count: number }[];
  recentActivity: NotesActivity[];
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string | undefined;
  data: T;
}

export interface ItemsApiResponse {
  success: boolean;
  data: {
    items: NotesItem[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      hasMore: boolean;
    };
  };
}

export interface GetItemsParams {
  view?: "all" | "favorites" | "trash" | undefined;
  folderId?: string | undefined;
  type?: ItemType | undefined;
  tag?: string | undefined;
  search?: string | undefined;
  sort?: "recent" | "oldest" | "name" | "size" | undefined;
  page?: number | undefined;
  limit?: number | undefined;
}

export interface CreateFolderPayload {
  name: string;
  parentFolderId?: string | null | undefined;
}

export interface UpdateFolderPayload {
  name?: string | undefined;
  isFavorite?: boolean | undefined;
}

export interface CreateItemPayload {
  type: ItemType;
  title: string;
  content?: string | undefined;
  linkUrl?: string | undefined;
  tags?: string[] | undefined;
  folderId?: string | null | undefined;
}

export interface CreateItemModalProps {
  open: boolean;
  onClose: () => void;
  defaultType?: ItemType;
  folders: NotesFolder[];
}

export interface CreateFolderModalProps {
  open: boolean;
  onClose: () => void;
  parentFolderId?: string | null | undefined;
}

export interface EditFolderModalProps {
  open: boolean;
  folder: NotesFolder | null;
  onClose: () => void;
  onSave: (id: string, name: string) => Promise<void>;
  isLoading?: boolean;
}

export interface EditItemModalProps {
  open: boolean;
  item: NotesItem | null;
  onClose: () => void;
  onSave: (
    id: string,
    data: { title: string; content?: string; linkUrl?: string },
  ) => Promise<void>;
  isLoading?: boolean;
}

interface PreviewData {
  title: string;
  type: "note" | "file" | "link";
  content?: string | undefined;
  fileUrl?: string | undefined;
  linkUrl?: string | undefined;
  sizeBytes?: number | undefined;
  itemId?: string | undefined;
}

export interface FilePreviewModalProps {
  open: boolean;
  onClose: () => void;
  data: PreviewData | NotesItem | null;
}

export type FilterView =
  | "all"
  | "my_files"
  | "resources"
  | "favorites"
  | "trash";

export interface FilterBarProps {
  activeView: FilterView;
  onViewChange: (view: FilterView) => void;
  search: string;
  onSearchChange: (search: string) => void;
  onOpenCreateItem: (type: "note" | "file" | "link") => void;
  onOpenCreateFolder: () => void;
  onImportFiles: (files: File[]) => void;
  onImportFolder: (folderName: string, files: File[]) => void;
}

export interface MyFilesSectionProps {
  folders: NotesFolder[];
  allFolders: NotesFolder[];
  showSubfolders: boolean;
  isFoldersLoading: boolean;
  selectedFolder: NotesFolder | null;
  folderItems: NotesItem[];
  folderItemsTotal: number;
  isFolderItemsLoading: boolean;
  isLoadingMoreFolderItems: boolean;
  onLoadMoreFolderItems: () => void;
  onOpenCreateFolder: () => void;
  onSelectFolder: (f: NotesFolder | null) => void;
  onToggleFavorite: (id: string, isFav: boolean) => void;
  onEditFolder: (folder: NotesFolder) => void;
  onDeleteFolder: (id: string) => void;
  onOpenFile: (item: NotesItem) => void;
  onEditFile: (item: NotesItem) => void;
  onToggleFavoriteItem: (id: string, isFav: boolean) => void;
  onTrashItem: (id: string) => void;
}

export interface ResourcesSectionProps {
  resources: NotesResource[];
  isLoading: boolean;
  onOpenResource: (id: string) => void;
}

export interface TrashSectionProps {
  items: NotesItem[];
  total: number;
  isLoading: boolean;
  isLoadingMore: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
  onRestore: (id: string) => void;
  onPermanentDelete: (id: string) => void;
}

export interface NotesOverviewWidgetProps {
  isLoading?: boolean;
  overview?: {
    stats?: {
      folders?: number;
      documents?: number;
      favorites?: number;
    };
    storage?: {
      usedBytes?: number;
      limitBytes?: number;
      percentage?: number;
    };
  };
}

export type QuickStatsWidgetProps = NotesOverviewWidgetProps;