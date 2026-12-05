import AddRoundedIcon from "@mui/icons-material/AddRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import FileUploadOutlinedIcon from "@mui/icons-material/FileUploadOutlined";
import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined";
import GridViewRoundedIcon from "@mui/icons-material/GridViewRounded";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import StarOutlineRoundedIcon from "@mui/icons-material/StarOutlineRounded";
import {
  Box,
  Button,
  InputAdornment,
  Menu,
  MenuItem,
  OutlinedInput,
  useTheme,
} from "@mui/material";
import { useRef, useState, type ChangeEvent, type MouseEvent } from "react";

import {
  filterBarWrapperSx,
  filterPillButtonSx,
  flexCenter,
  pillTabsContainerSx,
} from "../notesDocs.styles";
import type { FilterBarProps } from "../notesDocs.types";

const FilterBar = ({
  activeView,
  onViewChange,
  search,
  onSearchChange,
  onOpenCreateItem,
  onOpenCreateFolder,
  onImportFiles,
  onImportFolder,
}: FilterBarProps) => {
  const theme = useTheme();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const handleOpenMenu = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const [importAnchorEl, setImportAnchorEl] = useState<null | HTMLElement>(
    null,
  );
  const fileInputRef = useRef<HTMLInputElement>(null);
  const folderInputRef = useRef<HTMLInputElement>(null);

  const handleOpenImportMenu = (event: MouseEvent<HTMLButtonElement>) => {
    setImportAnchorEl(event.currentTarget);
  };

  const handleCloseImportMenu = () => {
    setImportAnchorEl(null);
  };

  const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length > 0) {
      onImportFiles(files);
    }
    e.target.value = "";
  };

  const handleFolderInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length > 0) {
      const relativePath = files[0]?.webkitRelativePath ?? "";
      const folderName =
        relativePath.split("/").find((segment) => segment.length > 0) ??
        "Imported Folder";
      onImportFolder(folderName, files);
    }
    e.target.value = "";
  };

  return (
    <Box sx={filterBarWrapperSx}>
      <input
        type="file"
        ref={fileInputRef}
        multiple
        style={{ display: "none" }}
        onChange={handleFileInputChange}
      />
      <input
        type="file"
        ref={folderInputRef}
        multiple
        style={{ display: "none" }}
        {...({ webkitdirectory: "", directory: "" } as any)}
        onChange={handleFolderInputChange}
      />

      <Box sx={pillTabsContainerSx}>
        <Button
          sx={filterPillButtonSx(activeView === "all")}
          startIcon={<GridViewRoundedIcon />}
          onClick={() => onViewChange("all")}
        >
          All
        </Button>
        <Button
          sx={filterPillButtonSx(activeView === "my_files")}
          startIcon={<FolderOutlinedIcon />}
          onClick={() => onViewChange("my_files")}
        >
          My Files
        </Button>
        <Button
          sx={filterPillButtonSx(activeView === "resources")}
          startIcon={<StarOutlineRoundedIcon />}
          onClick={() => onViewChange("resources")}
        >
          PrepVerse Resources
        </Button>
        <Button
          sx={filterPillButtonSx(activeView === "favorites")}
          startIcon={<FavoriteBorderRoundedIcon />}
          onClick={() => onViewChange("favorites")}
        >
          Favorites
        </Button>
        <Button
          sx={filterPillButtonSx(activeView === "trash")}
          startIcon={<DeleteOutlineRoundedIcon />}
          onClick={() => onViewChange("trash")}
        >
          Trash
        </Button>
      </Box>

      <Box
        sx={{
          ...flexCenter,
          flexWrap: "wrap",
          width: { xs: "100%", sm: "auto" },
          justifyContent: { xs: "flex-start", sm: "flex-end" },
        }}
      >
        <OutlinedInput
          placeholder="Search here..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          size="small"
          startAdornment={
            <InputAdornment position="start">
              <SearchRoundedIcon
                sx={{ fontSize: 20, color: theme.palette.black.secondary }}
              />
            </InputAdornment>
          }
          sx={{
            width: { xs: "100%", sm: 220 },
            backgroundColor: theme.palette.white.main,
            borderRadius: "8px",
          }}
        />

        <Button
          variant="outlined"
          startIcon={<FileUploadOutlinedIcon />}
          endIcon={<KeyboardArrowDownRoundedIcon />}
          onClick={handleOpenImportMenu}
          sx={{ borderRadius: "8px", height: "35px" }}
        >
          Import
        </Button>

        <Menu
          anchorEl={importAnchorEl}
          open={Boolean(importAnchorEl)}
          onClose={handleCloseImportMenu}
          slotProps={{
            paper: { sx: { borderRadius: "10px", mt: 1, minWidth: 200 } },
          }}
        >
          <MenuItem
            onClick={() => {
              handleCloseImportMenu();
              folderInputRef.current?.click();
            }}
          >
            <FolderOutlinedIcon
              sx={{ mr: 1.5, fontSize: 20, color: theme.palette.primary.main }}
            />
            Import Folder from PC
          </MenuItem>
          <MenuItem
            onClick={() => {
              handleCloseImportMenu();
              fileInputRef.current?.click();
            }}
          >
            <DescriptionOutlinedIcon
              sx={{ mr: 1.5, fontSize: 20, color: theme.palette.success.main }}
            />
            Import Files from PC
          </MenuItem>
        </Menu>

        <Button
          variant="contained"
          startIcon={<AddRoundedIcon />}
          endIcon={<KeyboardArrowDownRoundedIcon />}
          onClick={handleOpenMenu}
          sx={{ borderRadius: "8px", height: "35px" }}
        >
          New
        </Button>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleCloseMenu}
          slotProps={{
            paper: { sx: { borderRadius: "10px", mt: 1, minWidth: 150 } },
          }}
        >
          <MenuItem
            onClick={() => {
              handleCloseMenu();
              onOpenCreateFolder();
            }}
          >
            New Folder
          </MenuItem>
          <MenuItem
            onClick={() => {
              handleCloseMenu();
              onOpenCreateItem("note");
            }}
          >
            New Note
          </MenuItem>
          <MenuItem
            onClick={() => {
              handleCloseMenu();
              onOpenCreateItem("file");
            }}
          >
            Upload File
          </MenuItem>
          <MenuItem
            onClick={() => {
              handleCloseMenu();
              onOpenCreateItem("link");
            }}
          >
            Add Link
          </MenuItem>
        </Menu>
      </Box>
    </Box>
  );
};

export default FilterBar;
