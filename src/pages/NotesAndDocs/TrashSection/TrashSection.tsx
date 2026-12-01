import DeleteForeverRoundedIcon from "@mui/icons-material/DeleteForeverRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";
import LinkRoundedIcon from "@mui/icons-material/LinkRounded";
import PictureAsPdfRoundedIcon from "@mui/icons-material/PictureAsPdfRounded";
import RestoreFromTrashRoundedIcon from "@mui/icons-material/RestoreFromTrashRounded";
import {
  Box,
  Button,
  Chip,
  Grid,
  IconButton,
  Skeleton,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";

import {
  commonStyle,
  deleteForeverIcon,
  flexCenter,
  flexColumn,
  folderCardSx,
  headerRowStyle,
  restoreIconButtonSTyle,
  sectionCardSx,
  trashChipStyle,
  trashHaveNoData,
  twoRowScrollContainerSx,
} from "../notesDocs.styles";
import type { TrashSectionProps } from "../notesDocs.types";

const TrashSection = ({
  items,
  total,
  isLoading,
  isLoadingMore,
  hasMore,
  onLoadMore,
  onRestore,
  onPermanentDelete,
}: TrashSectionProps) => {
  const theme = useTheme();

  const getItemIcon = (type: string, theme: any) => {
    switch (type) {
      case "file":
        return (
          <PictureAsPdfRoundedIcon
            sx={{ color: theme.palette.error.main, fontSize: 30 }}
          />
        );
      case "link":
        return (
          <LinkRoundedIcon
            sx={{ color: theme.palette.primary.main800, fontSize: 30 }}
          />
        );
      default:
        return (
          <DescriptionRoundedIcon
            sx={{ color: theme.palette.primary.main, fontSize: 30 }}
          />
        );
    }
  };

  return (
    <Box sx={sectionCardSx}>
      <Box sx={headerRowStyle}>
        <Box sx={flexCenter}>
          <DeleteOutlineRoundedIcon
            sx={{ color: theme.palette.error.main, fontSize: 26 }}
          />
          <Typography
            variant="h6-bold"
            sx={{ color: theme.palette.black.main }}
          >
            Trash
          </Typography>
          <Chip
            label={`${items.length} of ${total} deleted items`}
            size="small"
            sx={trashChipStyle}
          />
        </Box>
      </Box>

      {isLoading ? (
        <Box sx={twoRowScrollContainerSx}>
          <Grid container spacing={2}>
            {Array.from({ length: 4 }, (_, index) => (
              <Grid
                key={`trash-skeleton-${index}`}
                size={{ xs: 12, sm: 6, md: 4, xl: 3 }}
              >
                <Box sx={{ ...folderCardSx, cursor: "default" }}>
                  <Box sx={commonStyle}>
                    <Skeleton variant="rounded" width={30} height={30} />
                    <Skeleton variant="circular" width={54} height={30} />
                  </Box>
                  <Box sx={{ mt: 1.5 }}>
                    <Skeleton variant="text" width="75%" height={22} />
                    <Skeleton variant="text" width="55%" height={20} />
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      ) : items.length === 0 ? (
        <Box sx={trashHaveNoData}>
          <Typography
            variant="body2"
            sx={{ color: theme.palette.black.secondary }}
          >
            Trash is empty. No deleted files or notes.
          </Typography>
        </Box>
      ) : (
        <Box sx={twoRowScrollContainerSx}>
          <Grid container spacing={2}>
            {items.map((item) => (
              <Grid
                key={item._id}
                size={{ xs: 12, sm: 6, md: 4, xl: 3 }}
                sx={{ mt: 2 }}
              >
                <Box sx={folderCardSx}>
                  <Box sx={commonStyle}>
                    {getItemIcon(item.type, theme)}
                    <Box sx={{ display: "flex", gap: 0.5 }}>
                      <Tooltip title="Restore Item">
                        <IconButton
                          size="small"
                          onClick={() => onRestore(item._id)}
                          sx={restoreIconButtonSTyle}
                        >
                          <RestoreFromTrashRoundedIcon sx={{ fontSize: 18 }} />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete Permanently">
                        <IconButton
                          size="small"
                          onClick={() => onPermanentDelete(item._id)}
                          sx={deleteForeverIcon}
                        >
                          <DeleteForeverRoundedIcon sx={{ fontSize: 18 }} />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </Box>

                  <Box sx={{ ...flexColumn, mt: 1.5 }}>
                    <Typography
                      variant="body-bold"
                      sx={{
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      variant="body1-medium"
                      sx={{
                        color: theme.palette.black.secondary,
                        textTransform: "capitalize",
                      }}
                    >
                      {item.type} • Deleted{" "}
                      {item.deletedAt
                        ? new Date(item.deletedAt).toLocaleDateString()
                        : ""}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
          {hasMore && (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
              <Button
                size="small"
                variant="outlined"
                onClick={onLoadMore}
                disabled={isLoadingMore}
              >
                {isLoadingMore ? "Loading..." : "Load more"}
              </Button>
            </Box>
          )}
        </Box>
      )}
    </Box>
  );
};

export default TrashSection;
