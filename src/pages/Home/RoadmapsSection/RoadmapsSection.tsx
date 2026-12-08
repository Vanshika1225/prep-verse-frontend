import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import {
  Box,
  Button,
  Container,
  LinearProgress,
  Skeleton,
  Typography,
  useTheme,
} from "@mui/material";
import { useRef } from "react";

import {
  flexColumn,
  flexSpacebetween,
  roadmapCard,
  roadmapLinearProgress,
  roadmapsCarouselRow,
  roadmapsLayout,
  sectionSpacing,
} from "../style";
import type { RoadmapsSectionProps } from "../types";

const RoadmapsSection = ({
  roadmaps,
  isLoading,
  onSelectRoadmap,
  onExploreAll,
}: RoadmapsSectionProps) => {
  const theme = useTheme();
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  return (
    <Box id="roadmaps" component="section" sx={sectionSpacing}>
      <Container
        maxWidth={false}
        sx={{
          maxWidth: "1200px",
          mx: "auto",
        }}
      >
        <Box sx={roadmapsLayout}>
          <Box sx={flexColumn}>
            <Typography
              variant="body-medium"
              sx={{ color: theme.palette.primary.main }}
            >
              Structured Learning Paths
            </Typography>
            <Typography variant="h4-medium" sx={{ mt: 1, mb: 1.5 }}>
              Roadmaps to guide your journey.
            </Typography>
            <Typography
              variant="body-medium"
              sx={{ color: theme.palette.black.secondary, mb: 2.5 }}
            >
              Step-by-step roadmaps crafted by experts to help you learn,
              practice and master in-demand skills.
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Button
                endIcon={<ArrowForwardIcon />}
                sx={{
                  color: theme.palette.primary.main,
                  textTransform: "none",
                  px: 0,
                }}
                onClick={onExploreAll}
              >
                <Typography variant="body-medium">
                  Explore Full Roadmaps
                </Typography>
              </Button>
            </Box>
          </Box>

          <Box ref={scrollContainerRef} sx={roadmapsCarouselRow(theme)}>
            {isLoading
              ? Array.from({ length: 4 }).map((_, idx) => (
                  <Skeleton
                    key={idx}
                    variant="rounded"
                    width={240}
                    height={190}
                    sx={{ flexShrink: 0 }}
                  />
                ))
              : roadmaps.map((roadmap) => (
                  <Box
                    key={roadmap._id}
                    sx={roadmapCard(theme)}
                    onClick={() => onSelectRoadmap(roadmap)}
                  >
                    <Typography variant="h6-bold" sx={{ mb: 1.5 }}>
                      {roadmap.title}
                    </Typography>

                    <Box
                      sx={{
                        ...flexColumn,
                        gap: 0.4,
                        mb: 2,
                      }}
                    >
                      <Typography
                        variant="body-medium"
                        sx={{ color: theme.palette.black.secondary }}
                      >
                        {roadmap.modulesCount} Modules
                      </Typography>
                      <Typography
                        variant="body-medium"
                        sx={{ color: theme.palette.black.secondary }}
                      >
                        {roadmap.topicsCount} Topics
                      </Typography>
                      <Typography
                        variant="body-medium"
                        sx={{ color: theme.palette.primary.main }}
                      >
                        {roadmap.level}
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        ...flexSpacebetween,
                        mb: 0.75,
                      }}
                    >
                      <Typography
                        variant="body-medium"
                        sx={{ color: theme.palette.black.secondary }}
                      >
                        Progress
                      </Typography>
                      <Typography variant="body-medium">
                        {roadmap.progressPercent}%
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={roadmap.progressPercent}
                      sx={roadmapLinearProgress}
                    />
                  </Box>
                ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default RoadmapsSection;
