import BarChartRoundedIcon from "@mui/icons-material/BarChartRounded";
import CloudQueueRoundedIcon from "@mui/icons-material/CloudQueueRounded";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined";
import StarBorderRoundedIcon from "@mui/icons-material/StarBorderRounded";
import {
  Box,
  CircularProgress,
  LinearProgress,
  Skeleton,
  Typography,
  useTheme,
} from "@mui/material";

import {
  commonStyle,
  flexCenter,
  flexColumn,
  libraryPercentageStyle,
  linearProgressSx,
  sidebarCardSx,
  statMiniTileSx,
} from "../notesDocs.styles";
import type {
  NotesOverviewWidgetProps,
  QuickStatsWidgetProps,
} from "../notesDocs.types";

const formatStorageSize = (bytes?: number) => {
  if (bytes === undefined || !Number.isFinite(bytes)) {
    return "--";
  }
  if (bytes < 0) {
    return "--";
  }
  if (bytes === 0) {
    return "0 B";
  }

  const units = ["B", "KB", "MB", "GB", "TB"];
  const unitIndex = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1,
  );
  const size = bytes / 1024 ** unitIndex;
  return `${size.toFixed(1)} ${units[unitIndex]}`;
};

export const StudyLibraryWidget = ({
  isLoading = false,
  overview,
}: NotesOverviewWidgetProps) => {
  const theme = useTheme();
  const storage = overview?.storage;
  const percentage = storage?.percentage;
  const progressValue =
    percentage !== undefined && Number.isFinite(percentage)
      ? Math.min(Math.max(percentage, 0), 100)
      : 0;
  const availableBytes =
    storage?.usedBytes !== undefined && storage.limitBytes !== undefined
      ? Math.max(storage.limitBytes - storage.usedBytes, 0)
      : undefined;

  return (
    <Box sx={sidebarCardSx}>
      <Box sx={commonStyle}>
        <Box sx={{ ...flexColumn, gap: 0.5 }}>
          <Box sx={flexCenter}>
            <BarChartRoundedIcon
              sx={{ color: theme.palette.primary.main, fontSize: 22 }}
            />
            <Typography variant="body-bold">Your Study Library</Typography>
          </Box>

          {isLoading ? (
            <Skeleton variant="text" width={90} height={42} />
          ) : (
            <Typography
              variant="h4-bold"
              sx={{
                mt: 0.5,
                lineHeight: 1.1,
              }}
            >
              {formatStorageSize(storage?.usedBytes)}
            </Typography>
          )}

          {isLoading ? (
            <Skeleton variant="text" width={90} />
          ) : (
            <Typography
              variant="body1-medium"
              sx={{ color: theme.palette.black.secondary }}
            >
              of {formatStorageSize(storage?.limitBytes)} used
            </Typography>
          )}
        </Box>

        <Box sx={{ position: "relative", display: "inline-flex" }}>
          <CircularProgress
            variant="determinate"
            value={100}
            size={70}
            thickness={5}
            sx={{ color: theme.palette.primary.main100 }}
          />
          <CircularProgress
            variant="determinate"
            value={progressValue}
            size={70}
            thickness={5}
            sx={{
              color: theme.palette.primary.main,
              position: "absolute",
              left: 0,
              strokeLinecap: "round",
            }}
          />
          <Box sx={libraryPercentageStyle}>
            {isLoading ? (
              <Skeleton variant="circular" width={28} height={28} />
            ) : (
              <Typography variant="body-bold">
                {percentage !== undefined && Number.isFinite(percentage)
                  ? `${Math.round(progressValue)}%`
                  : "--"}
              </Typography>
            )}
          </Box>
        </Box>
      </Box>

      <Box sx={{ mt: 2.2 }}>
        <LinearProgress
          variant="determinate"
          value={progressValue}
          sx={linearProgressSx}
        />
        <Box
          sx={{
            ...commonStyle,
            mt: 0.8,
          }}
        >
          <Typography
            variant="body1-medium"
            sx={{ color: theme.palette.black.secondary }}
          >
            {isLoading ? (
              <Skeleton variant="text" width={110} />
            ) : (
              `${formatStorageSize(availableBytes)} available`
            )}
          </Typography>
          <Typography
            variant="body1-bold"
            sx={{
              color: theme.palette.primary.main,
              cursor: "pointer",
            }}
          >
            Upgrade Plan
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export const QuickStatsWidget = ({
  isLoading = false,
  overview,
}: QuickStatsWidgetProps) => {
  const theme = useTheme();

  const stats = [
    {
      label: "Folders",
      value: overview?.stats?.folders ?? "--",
      color: theme.palette.primary.main100,
      icon: (
        <FolderOutlinedIcon
          sx={{ color: theme.palette.primary.main, fontSize: 24 }}
        />
      ),
    },
    {
      label: "Documents",
      value: overview?.stats?.documents ?? "--",
      color: "#F0FAF5",
      icon: <DescriptionOutlinedIcon sx={{ color: "#10B981", fontSize: 24 }} />,
    },
    {
      label: "Favorites",
      value: overview?.stats?.favorites ?? "--",
      color: theme.palette.warning.light,
      icon: (
        <StarBorderRoundedIcon
          sx={{ color: theme.palette.warning.main, fontSize: 24 }}
        />
      ),
    },
    {
      label: "Total Size",
      value: formatStorageSize(overview?.storage?.usedBytes),
      color: "#F0F7FF",
      icon: <CloudQueueRoundedIcon sx={{ color: "#3B82F6", fontSize: 24 }} />,
    },
  ];

  return (
    <Box sx={sidebarCardSx}>
      <Typography variant="body-bold" sx={{ mb: 2 }}>
        Quick Stats
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 1.5,
        }}
      >
        {stats.map((s) => (
          <Box
            key={s.label}
            sx={statMiniTileSx(s.color ?? theme.palette.background.paper)}
          >
            <Box sx={commonStyle}>
              {s.icon}
              {isLoading ? (
                <Skeleton variant="text" width={42} height={28} />
              ) : (
                <Typography variant="h6-bold">{s.value}</Typography>
              )}
            </Box>
            <Typography variant="body-medium">{s.label}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};
