import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import PictureAsPdfRoundedIcon from "@mui/icons-material/PictureAsPdfRounded";
import VerifiedUserRoundedIcon from "@mui/icons-material/VerifiedUserRounded";
import {
  Box,
  Chip,
  Grid,
  IconButton,
  Skeleton,
  Typography,
  useTheme,
} from "@mui/material";

import {
  commonStyle,
  curatedByUsStyle,
  dateWrapper,
  flexCenter,
  headerRowStyle,
  resourceCardSx,
  resourceDescStyle,
  resourceIconStyle,
  sectionCardSx,
  twoRowScrollContainerSx,
} from "../notesDocs.styles";
import type { ResourcesSectionProps } from "../notesDocs.types";

import NoDataFound from "@/components/NoDataFound/NoDataFound";

export const ResourcesSection = ({
  resources,
  isLoading,
  onOpenResource,
}: ResourcesSectionProps) => {
  const theme = useTheme();

  return (
    <Box sx={sectionCardSx}>
      <Box sx={headerRowStyle}>
        <Box sx={flexCenter}>
          <VerifiedUserRoundedIcon
            sx={{ color: theme.palette.success.main, fontSize: 26 }}
          />
          <Typography
            variant="h6-bold"
            sx={{ color: theme.palette.black.main }}
          >
            PrepVerse Resources
          </Typography>
          <Chip label="Curated by Us" size="small" sx={curatedByUsStyle} />
        </Box>
      </Box>

      <Box sx={twoRowScrollContainerSx}>
        <Grid container spacing={2}>
          {isLoading
            ? Array.from({ length: 4 }, (_, index) => (
                <Grid
                  key={`resource-skeleton-${index}`}
                  size={{ xs: 12, sm: 6, md: 3 }}
                >
                  <Box sx={{ ...resourceCardSx, cursor: "default" }}>
                    <Box sx={commonStyle}>
                      <Skeleton variant="rounded" width={32} height={32} />
                      <Skeleton variant="circular" width={32} height={32} />
                    </Box>
                    <Box sx={{ mt: 1 }}>
                      <Skeleton variant="text" width="80%" height={22} />
                      <Skeleton variant="text" width="100%" height={20} />
                      <Skeleton variant="text" width="65%" height={20} />
                    </Box>
                    <Box sx={{ ...dateWrapper, gap: 1 }}>
                      <Skeleton variant="text" width="40%" height={20} />
                      <Skeleton variant="text" width="35%" height={20} />
                    </Box>
                  </Box>
                </Grid>
              ))
            : resources.length === 0 ? (
              <Grid size={12}>
                <NoDataFound message="No curated resources are available right now." />
              </Grid>
            ) : resources.map((res) => (
                <Grid key={res._id} size={{ xs: 12, sm: 6, md: 3 }}>
                  <Box
                    sx={{
                      ...resourceCardSx,
                      cursor: "pointer",
                      "&:hover": {
                        borderColor: theme.palette.primary.main,
                        transform: "translateY(-2px)",
                      },
                    }}
                    onClick={() => onOpenResource(res._id)}
                  >
                    <Box sx={commonStyle}>
                      <PictureAsPdfRoundedIcon
                        sx={{ color: theme.palette.error.main, fontSize: 32 }}
                      />
                      <IconButton size="small" sx={resourceIconStyle}>
                        <OpenInNewRoundedIcon sx={{ fontSize: 18 }} />
                      </IconButton>
                    </Box>

                    <Box sx={{ mt: 1 }}>
                      <Typography
                        variant="body-bold"
                        sx={{
                          color: theme.palette.black.main,
                          lineHeight: 1.3,
                        }}
                      >
                        {res.title}
                      </Typography>
                      <Typography variant="body1-medium" sx={resourceDescStyle}>
                        {res.description}
                      </Typography>
                    </Box>

                    <Box sx={dateWrapper}>
                      <Typography
                        variant="body1-medium"
                        sx={{
                          color: theme.palette.black.secondary,
                        }}
                      >
                        {new Date(res.createdAt).toLocaleDateString()}
                      </Typography>
                      <Typography
                        variant="body1-bold"
                        sx={{
                          color: theme.palette.primary.main,
                        }}
                      >
                        Click to Open
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              ))}
        </Grid>
      </Box>
    </Box>
  );
};
