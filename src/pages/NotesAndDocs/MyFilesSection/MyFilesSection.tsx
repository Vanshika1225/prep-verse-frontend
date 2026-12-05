import AddRoundedIcon from "@mui/icons-material/AddRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import FolderOpenRoundedIcon from "@mui/icons-material/FolderOpenRounded";
import FolderRoundedIcon from "@mui/icons-material/FolderRounded";
import LinkRoundedIcon from "@mui/icons-material/LinkRounded";
import MoreVertRoundedIcon from "@mui/icons-material/MoreVertRounded";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import PictureAsPdfRoundedIcon from "@mui/icons-material/PictureAsPdfRounded";
import StarBorderRoundedIcon from "@mui/icons-material/StarBorderRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import {
  Box,
  Chip,
  Divider,
  Grid,
  IconButton,
  Menu,
  MenuItem,
  Skeleton,
  Typography,
  useTheme,
} from "@mui/material";
import { useRef, useState, type MouseEvent } from "react";

import {
  carouselStyle,
  commonStyle,
  createFolderDashedBoxSx,
  flexCenter,
  flexColumn,
  folderCardSx,
  folderNameStyle,
  headerRowStyle,
  iconButtonSTyle,
  myFileChipStyle,
  openPreviewIconStyle,
  sectionCardSx,
  twoRowScrollContainerSx,
} from "../notesDocs.styles";
import type {
  MyFilesSectionProps,
  NotesFolder,
  NotesItem,
} from "../notesDocs.types";
import { getFolderPath } from "../notesDocs.utils";

import NoDataFound from "@/components/NoDataFound/NoDataFound";

const MyFilesSection = ({
  folders,
  allFolders,
  showSubfolders,
  isFoldersLoading,
  selectedFolder,
  folderItems,
  folderItemsTotal,
  isFolderItemsLoading,
  isLoadingMoreFolderItems,
  onLoadMoreFolderItems,
  onOpenCreateFolder,
  onSelectFolder,
  onToggleFavorite,
  onEditFolder,
  onDeleteFolder,
  onOpenFile,
  onEditFile,
  onTrashItem,
}: MyFilesSectionProps) => {
  const theme = useTheme();
  const carouselRef = useRef<HTMLDivElement>(null);
  const childFolders = selectedFolder
    ? allFolders.filter(
        (folder) => folder.parentFolderId === selectedFolder._id,
      )
    : [];

  const [folderMenuAnchor, setFolderMenuAnchor] = useState<null | HTMLElement>(
    null,
  );
  const [activeMenuFolder, setActiveMenuFolder] = useState<NotesFolder | null>(
    null,
  );
  const [fileMenuAnchor, setFileMenuAnchor] = useState<null | HTMLElement>(
    null,
  );
  const [activeMenuFile, setActiveMenuFile] = useState<NotesItem | null>(null);

  const handleOpenFolderMenu = (
    e: MouseEvent<HTMLButtonElement>,
    folder: NotesFolder,
  ) => {
    e.stopPropagation();
    setFolderMenuAnchor(e.currentTarget);
    setActiveMenuFolder(folder);
  };
  const handleCloseFolderMenu = () => {
    setFolderMenuAnchor(null);
    setActiveMenuFolder(null);
  };

  const handleOpenFileMenu = (
    e: MouseEvent<HTMLButtonElement>,
    item: NotesItem,
  ) => {
    e.stopPropagation();
    setFileMenuAnchor(e.currentTarget);
    setActiveMenuFile(item);
  };
  const handleCloseFileMenu = () => {
    setFileMenuAnchor(null);
    setActiveMenuFile(null);
  };

  const handleScroll = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const scrollAmount = 260;
      carouselRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case "file":
        return (
          <PictureAsPdfRoundedIcon
            sx={{ color: theme.palette.error.main, fontSize: 28 }}
          />
        );
      case "link":
        return (
          <LinkRoundedIcon
            sx={{ color: theme.palette.primary.main800, fontSize: 28 }}
          />
        );
      default:
        return (
          <DescriptionRoundedIcon
            sx={{ color: theme.palette.primary.main, fontSize: 28 }}
          />
        );
    }
  };

  const renderFolderCard = (folder: NotesFolder) => {
    const isSelected = selectedFolder?._id === folder._id;

    return (
      <Box
        key={folder._id}
        onClick={() => onSelectFolder(folder)}
        sx={{
          ...folderCardSx,
          minWidth: { xs: 185, sm: 210 },
          maxWidth: { xs: 185, sm: 210 },
          flexShrink: 0,
          border: isSelected
            ? `2px solid ${theme.palette.primary.main}`
            : `1px solid ${theme.palette.border.main}`,
          backgroundColor: isSelected
            ? theme.palette.primary.main100
            : theme.palette.white.main,
          boxShadow: isSelected
            ? "0 4px 16px rgba(80, 35, 231, 0.15)"
            : "none",
          transform: isSelected ? "translateY(-2px)" : "none",
          position: "relative",
        }}
      >
        <Box sx={commonStyle}>
          <FolderRoundedIcon
            sx={{
              color: isSelected
                ? theme.palette.primary.main
                : theme.palette.secondary.main,
              fontSize: 38,
            }}
          />
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(folder._id, !folder.isFavorite);
              }}
              sx={{ color: theme.palette.warning.main, p: 0.5 }}
            >
              {folder.isFavorite ? (
                <StarRoundedIcon fontSize="small" />
              ) : (
                <StarBorderRoundedIcon fontSize="small" />
              )}
            </IconButton>

            <IconButton
              size="small"
              onClick={(e) => handleOpenFolderMenu(e, folder)}
              sx={{ color: theme.palette.border.main200, p: 0.5 }}
            >
              <MoreVertRoundedIcon fontSize="small" />
            </IconButton>
          </Box>
        </Box>

        <Box sx={{ ...flexColumn, mt: 1.5 }}>
          <Typography variant="body-bold" sx={folderNameStyle}>
            {getFolderPath(folder, allFolders)}
          </Typography>
          <Typography
            variant="caption"
            sx={{
              color: isSelected
                ? theme.palette.primary.main
                : theme.palette.black.secondary,
              fontWeight: isSelected ? 600 : 400,
            }}
          >
            {folder.itemCount ?? 0} items
          </Typography>
        </Box>
      </Box>
    );
  };

  return (
    <Box sx={sectionCardSx}>
      <Box sx={headerRowStyle}>
        <Box sx={flexCenter}>
          <FolderRoundedIcon
            sx={{ color: theme.palette.primary.main, fontSize: 26 }}
          />
          <Typography
            variant="h6-bold"
            sx={{ color: theme.palette.black.main }}
          >
            My Files
          </Typography>
          <Chip
            label="Your Personal Folders"
            size="small"
            sx={myFileChipStyle}
          />
        </Box>

        <Box sx={flexCenter}>
          <IconButton
            size="small"
            onClick={() => handleScroll("left")}
            aria-label="Previous folders"
            sx={iconButtonSTyle}
          >
            <ChevronLeftRoundedIcon sx={{ fontSize: 20 }} />
          </IconButton>
          <IconButton
            size="small"
            onClick={() => handleScroll("right")}
            aria-label="Next folders"
            sx={iconButtonSTyle}
          >
            <ChevronRightRoundedIcon sx={{ fontSize: 20 }} />
          </IconButton>
        </Box>
      </Box>

      <Box ref={carouselRef} sx={carouselStyle}>
        {isFoldersLoading &&
          Array.from({ length: 3 }, (_, index) => (
            <Box
              key={`folder-skeleton-${index}`}
              sx={{
                ...folderCardSx,
                minWidth: { xs: 185, sm: 210 },
                maxWidth: { xs: 185, sm: 210 },
                flexShrink: 0,
                cursor: "default",
              }}
            >
              <Box sx={commonStyle}>
                <Skeleton variant="rounded" width={38} height={38} />
                <Skeleton variant="circular" width={32} height={32} />
              </Box>
              <Box sx={{ ...flexColumn, mt: 1.5 }}>
                <Skeleton variant="text" width="70%" height={24} />
                <Skeleton variant="text" width="40%" height={18} />
              </Box>
            </Box>
          ))}

        {showSubfolders && !isFoldersLoading && (
          <Box
            onClick={() => onSelectFolder(null)}
            sx={{
              ...folderCardSx,
              minWidth: { xs: 185, sm: 210 },
              maxWidth: { xs: 185, sm: 210 },
              flexShrink: 0,
              border: !selectedFolder
                ? `2px solid ${theme.palette.primary.main}`
                : `1px solid ${theme.palette.border.main}`,
              backgroundColor: !selectedFolder
                ? theme.palette.primary.main100
                : theme.palette.white.main,
              boxShadow: !selectedFolder
                ? "0 4px 16px rgba(80, 35, 231, 0.15)"
                : "none",
            }}
          >
            <Box sx={commonStyle}>
              <FolderOpenRoundedIcon
                sx={{
                  color: theme.palette.primary.main,
                  fontSize: 38,
                }}
              />
            </Box>
            <Box sx={{ ...flexColumn, mt: 1.5 }}>
              <Typography variant="body-bold" sx={folderNameStyle}>
                Root Files
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Files outside folders
              </Typography>
            </Box>
          </Box>
        )}

        {folders.map(renderFolderCard)}

        <Box
          sx={{
            ...createFolderDashedBoxSx,
            minWidth: { xs: 160, sm: 180 },
            maxWidth: { xs: 160, sm: 180 },
            flexShrink: 0,
          }}
          onClick={onOpenCreateFolder}
        >
          <AddRoundedIcon
            sx={{ color: theme.palette.primary.main, fontSize: 26 }}
          />
          <Typography
            variant="body2"
            sx={{ color: theme.palette.primary.main, fontWeight: 600 }}
          >
            Create Folder
          </Typography>
        </Box>
      </Box>

      {showSubfolders && selectedFolder && childFolders.length > 0 && (
        <Box sx={{ mt: 2 }}>
          <Typography variant="body-bold" sx={{ display: "block", mb: 1 }}>
            Folders in {getFolderPath(selectedFolder, allFolders)}
          </Typography>
          <Box sx={carouselStyle}>{childFolders.map(renderFolderCard)}</Box>
        </Box>
      )}

      <Divider sx={{ my: 2.5, borderColor: theme.palette.primary.main100 }} />

      <Box sx={{ ...flexCenter, mb: 2 }}>
        <Typography
          variant="body-bold"
          sx={{ color: theme.palette.black.main }}
        >
          Files in{" "}
          {selectedFolder
            ? getFolderPath(selectedFolder, allFolders)
            : "Root"}
        </Typography>
        <Chip
          label={`${folderItemsTotal} items`}
          size="small"
          sx={myFileChipStyle}
        />
      </Box>

      {isFolderItemsLoading || (isFoldersLoading && !selectedFolder) ? (
        <Box sx={twoRowScrollContainerSx}>
          <Grid container spacing={2}>
            {Array.from({ length: 4 }, (_, index) => (
              <Grid
                key={`item-skeleton-${index}`}
                size={{ xs: 12, sm: 6, md: 4, xl: 3 }}
              >
                <Box sx={{ ...folderCardSx, cursor: "default" }}>
                  <Box sx={commonStyle}>
                    <Skeleton variant="rounded" width={30} height={30} />
                    <Skeleton variant="circular" width={28} height={28} />
                  </Box>
                  <Box sx={{ ...flexColumn, mt: 1.5 }}>
                    <Skeleton variant="text" width="75%" height={22} />
                    <Skeleton variant="text" width="45%" height={20} />
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      ) : folderItems.length === 0 ? (
        <NoDataFound message='This folder has no files or notes yet. Use the "+ New" button above to add one.' />
      ) : (
        <Box
          sx={{ ...twoRowScrollContainerSx, maxHeight: 300 }}
          onScroll={(event) => {
            const element = event.currentTarget;
            if (
              element.scrollHeight - element.scrollTop - element.clientHeight <
              48
            ) {
              onLoadMoreFolderItems();
            }
          }}
        >
          <Grid container spacing={2}>
            {folderItems.map((item) => (
              <Grid key={item._id} size={{ xs: 12, sm: 6, md: 4, xl: 3 }} sx={{mt:1}}>
                <Box
                  sx={{
                    ...folderCardSx,
                    cursor: "pointer",
                    "&:hover": {
                      borderColor: theme.palette.primary.main,
                      boxShadow: "0 6px 18px rgba(80, 35, 231, 0.08)",
                      transform: "translateY(-2px)",
                    },
                  }}
                  onClick={() => onOpenFile(item)}
                >
                  <Box sx={commonStyle}>
                    {getFileIcon(item.type)}
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <IconButton
                        size="small"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenFile(item);
                        }}
                        title="Open Preview"
                        sx={openPreviewIconStyle}
                      >
                        <OpenInNewRoundedIcon sx={{ fontSize: 16 }} />
                      </IconButton>

                      <IconButton
                        size="small"
                        onClick={(e) => handleOpenFileMenu(e, item)}
                        sx={{ color: theme.palette.border.main200, p: 0.5 }}
                      >
                        <MoreVertRoundedIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </Box>

                  <Box sx={{ ...flexColumn, mt: 1.5 }}>
                    <Typography
                      variant="body-bold"
                      sx={{
                        color: theme.palette.black.main,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      variant="body-medium"
                      sx={{
                        color: theme.palette.black.secondary,
                        textTransform: "capitalize",
                      }}
                    >
                      {item.type}{" "}
                      {item.file?.size
                        ? `• ${(item.file.size / (1024 * 1024)).toFixed(1)} MB`
                        : ""}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
            {isLoadingMoreFolderItems && (
              <Grid size={{ xs: 12, sm: 6, md: 4, xl: 3 }}>
                <Box sx={{ ...folderCardSx, cursor: "default" }}>
                  <Box sx={commonStyle}>
                    <Skeleton variant="rounded" width={30} height={30} />
                    <Skeleton variant="circular" width={28} height={28} />
                  </Box>
                  <Box sx={{ ...flexColumn, mt: 1.5 }}>
                    <Skeleton variant="text" width="75%" height={22} />
                    <Skeleton variant="text" width="45%" height={20} />
                  </Box>
                </Box>
              </Grid>
            )}
          </Grid>
        </Box>
      )}

      <Menu
        anchorEl={folderMenuAnchor}
        open={Boolean(folderMenuAnchor)}
        onClose={handleCloseFolderMenu}
        slotProps={{
          paper: { sx: { borderRadius: "10px", minWidth: 160, py: 0.5 } },
        }}
      >
        <MenuItem
          onClick={() => {
            if (activeMenuFolder) onEditFolder(activeMenuFolder);
            handleCloseFolderMenu();
          }}
        >
          <EditOutlinedIcon
            sx={{ mr: 1.5, fontSize: 18, color: theme.palette.primary.main }}
          />
          Rename
        </MenuItem>
        <MenuItem
          onClick={() => {
            if (activeMenuFolder) {
              onToggleFavorite(
                activeMenuFolder._id,
                !activeMenuFolder.isFavorite,
              );
            }
            handleCloseFolderMenu();
          }}
        >
          <StarBorderRoundedIcon
            sx={{ mr: 1.5, fontSize: 18, color: theme.palette.warning.main }}
          />
          {activeMenuFolder?.isFavorite ? "Unfavorite" : "Favorite"}
        </MenuItem>
        <Divider sx={{ my: 0.5 }} />
        <MenuItem
          onClick={() => {
            if (activeMenuFolder) onDeleteFolder(activeMenuFolder._id);
            handleCloseFolderMenu();
          }}
          sx={{ color: theme.palette.error.main }}
        >
          <DeleteOutlineRoundedIcon sx={{ mr: 1.5, fontSize: 18 }} />
          Delete Folder
        </MenuItem>
      </Menu>

      <Menu
        anchorEl={fileMenuAnchor}
        open={Boolean(fileMenuAnchor)}
        onClose={handleCloseFileMenu}
        slotProps={{
          paper: { sx: { borderRadius: "10px", minWidth: 160, py: 0.5 } },
        }}
      >
        <MenuItem
          onClick={() => {
            if (activeMenuFile) onOpenFile(activeMenuFile);
            handleCloseFileMenu();
          }}
        >
          <OpenInNewRoundedIcon
            sx={{ mr: 1.5, fontSize: 18, color: theme.palette.primary.main }}
          />
          Preview
        </MenuItem>
        <MenuItem
          onClick={() => {
            if (activeMenuFile) onEditFile(activeMenuFile);
            handleCloseFileMenu();
          }}
        >
          <EditOutlinedIcon
            sx={{ mr: 1.5, fontSize: 18, color: theme.palette.success.main }}
          />
          Edit
        </MenuItem>
        <Divider sx={{ my: 0.5 }} />
        <MenuItem
          onClick={() => {
            if (activeMenuFile) onTrashItem(activeMenuFile._id);
            handleCloseFileMenu();
          }}
          sx={{ color: theme.palette.error.main }}
        >
          <DeleteOutlineRoundedIcon sx={{ mr: 1.5, fontSize: 18 }} />
          Move to Trash
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default MyFilesSection;
