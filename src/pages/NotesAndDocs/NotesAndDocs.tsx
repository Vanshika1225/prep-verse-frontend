import { Box, Grid, Snackbar, Typography, useTheme } from "@mui/material";
import { useEffect, useRef, useState } from "react";

import CreateFolderModal from "./CreateFolderModal/CreateFolderModal";
import CreateItemModal from "./CreateItemModal/CreateItemModal";
import EditFolderModal from "./EditFolderModal/EditFolderModal";
import EditItemModal from "./EditItemModal/EditItemModal";
import FilePreviewModal from "./FilePreviewModal/FilePreviewModal";
import FilterBar from "./FilterBar/FilterBar";
import MyFilesSection from "./MyFilesSection/MyFilesSection";
import { ResourcesSection } from "./ResourcesSection/ResourcesSection";
import {
  QuickStatsWidget,
  StudyLibraryWidget,
} from "./RightSidebarWidgets/RightSidebarWidgets";
import TrashSection from "./TrashSection/TrashSection";
import { flexColumn, pageContainerSx } from "./notesDocs.styles";
import type {
  FilterView,
  ItemType,
  NotesFolder,
  NotesItem,
} from "./notesDocs.types";

import {
  useCreateFolderMutation,
  useDeleteFolderMutation,
  useDeleteItemForeverMutation,
  useGetFoldersQuery,
  useGetItemsQuery,
  useGetOverviewQuery,
  useGetResourcesQuery,
  useLazyDownloadResourceQuery,
  useRestoreItemMutation,
  useTrashItemMutation,
  useUpdateFolderMutation,
  useUpdateItemMutation,
  useUploadItemMutation,
} from "@/services/notesDocsApi";

const NOTES_ITEMS_PAGE_SIZE = 30;

export const NotesAndDocs = () => {
  const theme = useTheme();

  const [activeView, setActiveView] = useState<FilterView>("all");
  const [search, setSearch] = useState("");
  const [isFolderModalOpen, setIsFolderModalOpen] = useState(false);
  const [isItemModalOpen, setIsItemModalOpen] = useState(false);
  const [itemTypeToCreate, setItemTypeToCreate] = useState<ItemType>("note");
  const [selectedFolder, setSelectedFolder] = useState<NotesFolder | null>(
    null,
  );
  const [editingFolder, setEditingFolder] = useState<NotesFolder | null>(null);
  const [editingItem, setEditingItem] = useState<NotesItem | null>(null);
  const [previewData, setPreviewData] = useState<
    | NotesItem
    | {
        title: string;
        type: "note" | "file" | "link";
        fileUrl?: string;
        content?: string;
        linkUrl?: string;
      }
    | null
  >(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [importStatus, setImportStatus] = useState<string | null>(null);
  const [folderItemsPageState, setFolderItemsPageState] = useState({
    key: "",
    page: 1,
  });
  const [trashItemsPageState, setTrashItemsPageState] = useState({
    key: "",
    page: 1,
  });
  const [loadedFolderItems, setLoadedFolderItems] = useState<{
    key: string;
    items: NotesItem[];
  }>({ key: "", items: [] });
  const [loadedTrashItems, setLoadedTrashItems] = useState<{
    key: string;
    items: NotesItem[];
  }>({ key: "", items: [] });
  const isLoadingMoreFolderItemsRef = useRef(false);

  const { data: overviewRes, isLoading: isOverviewLoading } =
    useGetOverviewQuery();
  const {
    data: foldersRes,
    isLoading: isFoldersLoading,
  } = useGetFoldersQuery(
    activeView === "favorites" ? { favorite: true } : undefined,
  );
  const { data: resourcesRes, isLoading: isResourcesLoading } =
    useGetResourcesQuery({ search, limit: 12 });

  const folders = foldersRes?.data ?? [];
  const resources = resourcesRes?.data ?? [];
  const overview = overviewRes?.data;

  const filteredFolders = search.trim()
    ? folders.filter((f: any) =>
        f.name.toLowerCase().includes(search.trim().toLowerCase()),
      )
    : folders;

  useEffect(() => {
    if (filteredFolders.length > 0) {
      const exists = filteredFolders.find(
        (f: any) => f._id === selectedFolder?._id,
      );
      if (!exists) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSelectedFolder(filteredFolders[0] ?? null);
      }
    } else {
      setSelectedFolder(null);
    }
  }, [filteredFolders, selectedFolder]);

  const folderItemsKey = `${selectedFolder?._id ?? ""}:${search}`;
  const folderItemsPage =
    folderItemsPageState.key === folderItemsKey
      ? folderItemsPageState.page
      : 1;
  const {
    currentData: folderItemsRes,
    isLoading: isFolderItemsLoading,
    isFetching: isFolderItemsFetching,
  } = useGetItemsQuery(
    {
      folderId: selectedFolder?._id,
      search: search || undefined,
      page: folderItemsPage,
      limit: NOTES_ITEMS_PAGE_SIZE,
    },
    { skip: !selectedFolder },
  );
  const trashItemsKey = search;
  const trashItemsPage =
    trashItemsPageState.key === trashItemsKey ? trashItemsPageState.page : 1;
  const {
    currentData: trashItemsRes,
    isLoading: isTrashLoading,
    isFetching: isTrashFetching,
  } = useGetItemsQuery(
    {
      view: "trash",
      search: search || undefined,
      page: trashItemsPage,
      limit: NOTES_ITEMS_PAGE_SIZE,
    },
    { skip: activeView !== "trash" },
  );

  const [createFolder] = useCreateFolderMutation();
  const [updateFolder, { isLoading: isUpdatingFolder }] =
    useUpdateFolderMutation();
  const [deleteFolder] = useDeleteFolderMutation();
  const [uploadItem] = useUploadItemMutation();
  const [updateItem, { isLoading: isUpdatingItem }] = useUpdateItemMutation();
  const [trashItem] = useTrashItemMutation();
  const [restoreItem] = useRestoreItemMutation();
  const [deleteItemForever] = useDeleteItemForeverMutation();
  const [triggerDownload] = useLazyDownloadResourceQuery();

  const folderItems =
    loadedFolderItems.key === folderItemsKey ? loadedFolderItems.items : [];
  const trashItems =
    loadedTrashItems.key === trashItemsKey ? loadedTrashItems.items : [];

  useEffect(() => {
    const pageItems = folderItemsRes?.data?.items;
    if (!pageItems) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoadedFolderItems((previous) => {
      const currentItems =
        folderItemsPage === 1 || previous.key !== folderItemsKey
          ? []
          : previous.items;
      const itemsById = new Map(currentItems.map((item) => [item._id, item]));
      pageItems.forEach((item) => itemsById.set(item._id, item));

      return { key: folderItemsKey, items: Array.from(itemsById.values()) };
    });
  }, [folderItemsKey, folderItemsPage, folderItemsRes]);

  useEffect(() => {
    const pageItems = trashItemsRes?.data?.items;
    if (!pageItems) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoadedTrashItems((previous) => {
      const currentItems =
        trashItemsPage === 1 || previous.key !== trashItemsKey
          ? []
          : previous.items;
      const itemsById = new Map(currentItems.map((item) => [item._id, item]));
      pageItems.forEach((item) => itemsById.set(item._id, item));

      return { key: trashItemsKey, items: Array.from(itemsById.values()) };
    });
  }, [trashItemsKey, trashItemsPage, trashItemsRes]);

  useEffect(() => {
    if (!isFolderItemsFetching) {
      isLoadingMoreFolderItemsRef.current = false;
    }
  }, [folderItemsPage, isFolderItemsFetching]);

  const handleLoadMoreFolderItems = () => {
    if (
      !folderItemsRes?.data.pagination.hasMore ||
      isFolderItemsFetching ||
      isLoadingMoreFolderItemsRef.current
    ) {
      return;
    }

    isLoadingMoreFolderItemsRef.current = true;
    setFolderItemsPageState({
      key: folderItemsKey,
      page: folderItemsPage + 1,
    });
  };

  const handleLoadMoreTrashItems = () => {
    if (!trashItemsRes?.data.pagination.hasMore || isTrashFetching) {
      return;
    }

    setTrashItemsPageState({
      key: trashItemsKey,
      page: trashItemsPage + 1,
    });
  };

  const resetTrashItemsPagination = () => {
    setTrashItemsPageState({ key: trashItemsKey, page: 1 });
    setLoadedTrashItems({ key: "", items: [] });
  };

  const handleOpenCreateItem = (type: ItemType) => {
    setItemTypeToCreate(type);
    setIsItemModalOpen(true);
  };

  const handleToggleFavoriteFolder = (id: string, isFavorite: boolean) => {
    updateFolder({ id, data: { isFavorite } });
  };

  const handleToggleFavoriteItem = (id: string, isFavorite: boolean) => {
    updateItem({ id, data: { isFavorite } });
  };

  const handleDeleteFolder = async (id: string) => {
    try {
      await deleteFolder(id).unwrap();
      if (selectedFolder?._id === id) {
        setSelectedFolder(null);
      }
      setImportStatus("Folder deleted. Items moved to Trash.");
      setTimeout(() => setImportStatus(null), 3000);
    } catch (err) {
      console.error("Delete folder failed", err);
    }
  };

  const handleSaveEditedFolder = async (id: string, name: string) => {
    try {
      await updateFolder({ id, data: { name } }).unwrap();
      setImportStatus("Folder renamed successfully.");
      setTimeout(() => setImportStatus(null), 3000);
    } catch (err) {
      console.error("Rename folder failed", err);
    }
  };

  const handleTrashItem = async (id: string) => {
    try {
      await trashItem(id).unwrap();
      setImportStatus("Item moved to Trash.");
      setTimeout(() => setImportStatus(null), 3000);
    } catch (err) {
      console.error("Trash item failed", err);
    }
  };

  const handleSaveEditedItem = async (
    id: string,
    data: { title: string; content?: string; linkUrl?: string },
  ) => {
    try {
      await updateItem({ id, data }).unwrap();
      setImportStatus("File updated successfully.");
      setTimeout(() => setImportStatus(null), 3000);
    } catch (err) {
      console.error("Update item failed", err);
    }
  };

  const handleOpenFile = (item: NotesItem) => {
    setPreviewData(item);
    setIsPreviewOpen(true);
  };

  const handleOpenResource = async (id: string) => {
    const res = await triggerDownload(id).unwrap();
    const found = resources.find((r: any) => r._id === id);
    if (res?.data?.url) {
      setPreviewData({
        title: found?.title ?? "Resource Preview",
        type: "file",
        fileUrl: res.data.url,
      });
      setIsPreviewOpen(true);
    }
  };

  const handleImportFolder = async (folderName: string, files: File[]) => {
    try {
      setImportStatus(`Creating folder "${folderName}"...`);
      const folderRes = await createFolder({ name: folderName }).unwrap();
      const newFolder = folderRes.data;

      setSelectedFolder(newFolder);

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (!file) continue;

        setImportStatus(
          `Uploading file ${i + 1} of ${files.length}: ${file.name}...`,
        );

        const formData = new FormData();
        formData.append("file", file);
        formData.append("title", file.name);
        formData.append("folderId", newFolder._id);

        try {
          await uploadItem(formData).unwrap();
        } catch (uploadErr) {
          console.error(`Failed to upload ${file?.name}:`, uploadErr);
        }
      }

      setImportStatus(`Successfully imported folder "${folderName}"!`);
      setTimeout(() => setImportStatus(null), 3000);
    } catch (err) {
      console.error("Folder import error:", err);
      setImportStatus("Failed to import folder. Please check file sizes.");
      setTimeout(() => setImportStatus(null), 3000);
    }
  };

  const handleImportFiles = async (files: File[]) => {
    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (!file) continue;

        setImportStatus(
          `Uploading file ${i + 1} of ${files.length}: ${file.name}...`,
        );

        const formData = new FormData();
        formData.append("file", file);
        formData.append("title", file.name);
        if (selectedFolder?._id) {
          formData.append("folderId", selectedFolder._id);
        }

        try {
          await uploadItem(formData).unwrap();
        } catch (uploadErr) {
          console.error(`Failed to upload ${file.name}:`, uploadErr);
        }
      }

      setImportStatus(`Successfully uploaded ${files.length} file(s)!`);
      setTimeout(() => setImportStatus(null), 3000);
    } catch (err) {
      console.error("Files import error:", err);
      setImportStatus("Failed to upload files. Please try again.");
      setTimeout(() => setImportStatus(null), 3000);
    }
  };

  const handleRestoreItem = async (id: string) => {
    resetTrashItemsPagination();
    try {
      await restoreItem(id).unwrap();
      setImportStatus("Item restored.");
      setTimeout(() => setImportStatus(null), 3000);
    } catch (err) {
      console.error("Restore item failed", err);
      setImportStatus("Failed to restore file. Please try again.");
      setTimeout(() => setImportStatus(null), 3000);
    }
  };

  const handleDeletePermanent = (id: string) => {
    resetTrashItemsPagination();
    deleteItemForever(id);
  };

  return (
    <Box sx={pageContainerSx}>
      <Box sx={flexColumn}>
        <Typography
          variant="h5-bold"
          sx={{
            color: theme.palette.black.main,
          }}
        >
          Notes & Docs
        </Typography>
        <Typography
          variant="body-medium"
          sx={{ color: theme.palette.black.secondary, mt: 0.4 }}
        >
          Organize, store and access your study material all in one place
        </Typography>
      </Box>

      <FilterBar
        activeView={activeView}
        onViewChange={(view: any) => {
          setActiveView(view);
        }}
        search={search}
        onSearchChange={setSearch}
        onOpenCreateItem={handleOpenCreateItem}
        onOpenCreateFolder={() => setIsFolderModalOpen(true)}
        onImportFiles={handleImportFiles}
        onImportFolder={handleImportFolder}
      />

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, lg: 8.7 }} sx={{ ...flexColumn, gap: 3 }}>
          {activeView === "trash" && (
            <TrashSection
              items={trashItems}
              total={trashItemsRes?.data.pagination.total ?? trashItems.length}
              isLoading={isTrashLoading}
              isLoadingMore={isTrashFetching && !isTrashLoading}
              hasMore={trashItemsRes?.data.pagination.hasMore ?? false}
              onLoadMore={handleLoadMoreTrashItems}
              onRestore={handleRestoreItem}
              onPermanentDelete={handleDeletePermanent}
            />
          )}

          {activeView !== "trash" && activeView !== "resources" && (
            <MyFilesSection
              folders={filteredFolders}
              isFoldersLoading={isFoldersLoading}
              selectedFolder={selectedFolder}
              folderItems={folderItems}
              folderItemsTotal={
                folderItemsRes?.data.pagination.total ?? folderItems.length
              }
              isFolderItemsLoading={isFolderItemsLoading}
              isLoadingMoreFolderItems={
                isFolderItemsFetching && !isFolderItemsLoading
              }
              onLoadMoreFolderItems={handleLoadMoreFolderItems}
              onOpenCreateFolder={() => setIsFolderModalOpen(true)}
              onSelectFolder={setSelectedFolder}
              onToggleFavorite={handleToggleFavoriteFolder}
              onEditFolder={setEditingFolder}
              onDeleteFolder={handleDeleteFolder}
              onOpenFile={handleOpenFile}
              onEditFile={setEditingItem}
              onToggleFavoriteItem={handleToggleFavoriteItem}
              onTrashItem={handleTrashItem}
            />
          )}

          {(activeView === "all" || activeView === "resources") && (
            <ResourcesSection
              resources={resources}
              isLoading={isResourcesLoading}
              onOpenResource={handleOpenResource}
            />
          )}
        </Grid>

        <Grid size={{ xs: 12, lg: 3.3 }} sx={{ ...flexColumn, gap: 2.5 }}>
          <StudyLibraryWidget
            isLoading={isOverviewLoading}
            {...(overview ? { overview } : {})}
          />

          <QuickStatsWidget
            isLoading={isOverviewLoading}
            {...(overview ? { overview } : {})}
          />
        </Grid>
      </Grid>

      <FilePreviewModal
        open={isPreviewOpen}
        onClose={() => {
          setIsPreviewOpen(false);
          setPreviewData(null);
        }}
        data={previewData}
      />

      <EditFolderModal
        open={Boolean(editingFolder)}
        folder={editingFolder}
        onClose={() => setEditingFolder(null)}
        onSave={handleSaveEditedFolder}
        isLoading={isUpdatingFolder}
      />

      <EditItemModal
        open={Boolean(editingItem)}
        item={editingItem}
        onClose={() => setEditingItem(null)}
        onSave={handleSaveEditedItem}
        isLoading={isUpdatingItem}
      />

      <Snackbar
        open={Boolean(importStatus)}
        message={importStatus}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      />

      <CreateFolderModal
        open={isFolderModalOpen}
        onClose={() => setIsFolderModalOpen(false)}
      />

      <CreateItemModal
        open={isItemModalOpen}
        onClose={() => setIsItemModalOpen(false)}
        defaultType={itemTypeToCreate}
        folders={folders}
      />
    </Box>
  );
};

export default NotesAndDocs;
