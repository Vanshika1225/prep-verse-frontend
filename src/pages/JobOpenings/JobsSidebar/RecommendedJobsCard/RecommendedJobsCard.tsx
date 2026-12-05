import { Avatar, Box, Typography, useTheme } from "@mui/material";
import { useState } from "react";

import {
  companyLogoBox,
  companyLogoImg,
  companyNameAvatar,
  flexColumn,
  recommendationTitleSTyle,
  recommendedItemContainer,
  sidebarCard,
} from "../../style";
import type { RecommendedJobsCardProps } from "../../types";

import RecommendedJobsSkeleton from "./RecommendedJobsSkeleton";

import NoDataFound from "@/components/NoDataFound/NoDataFound";
import { getInitials } from "@/utils/CommonMethods";

const RecommendedJobsCard = ({
  jobs,
  isLoading = false,
  onSelectJob,
}: RecommendedJobsCardProps) => {
  const theme = useTheme();
  const [failedLogo, setFailedLogo] = useState<string | null>(null);

  return (
    <Box sx={sidebarCard}>
      <Box sx={{ mb: 2 }}>
        <Typography
          variant="p-bold"
          sx={{ color: theme.palette.black.main, fontSize: 15, mb: 2 }}
        >
          Recommended for You
        </Typography>
      </Box>

      {isLoading ? (
        <RecommendedJobsSkeleton />
      ) : jobs.length === 0 ? (
        <NoDataFound
          message="No recommended jobs available right now. Check back later for new opportunities."
        />
      ) : (
        jobs.slice(0, 3).map((job) => (
          <Box
            key={job._id}
            onClick={() => onSelectJob?.(job)}
            sx={{ ...recommendedItemContainer, cursor: "pointer" }}
          >
            <Box sx={{ display: "flex", gap: 1.5, minWidth: 0, width: "100%" }}>
              <Box
                sx={{
                  ...companyLogoBox,
                  width: 56,
                  height: 40,
                  flexShrink: 0,
                }}
              >
                {job.companyLogo && failedLogo !== job.companyLogo ? (
                  <Box
                    component="img"
                    src={job.companyLogo}
                    alt={job.company}
                    sx={companyLogoImg}
                    onError={() => setFailedLogo(job.companyLogo ?? null)}
                  />
                ) : (
                  <Avatar
                    variant="rounded"
                    sx={{
                      ...companyNameAvatar(theme),
                      width: "100%",
                      height: "100%",
                      borderRadius: "inherit",
                    }}
                  >
                    {getInitials(job.company)}
                  </Avatar>
                )}
              </Box>

              <Box sx={{ ...flexColumn, flex: 1, minWidth: 0 }}>
                <Typography variant="body-bold" sx={recommendationTitleSTyle}>
                  {job.title}
                </Typography>

                <Typography
                  variant="body1-medium"
                  sx={{ color: theme.palette.black.secondary }}
                >
                  {job.company}
                </Typography>

                <Box sx={{ ...flexColumn, flexWrap: "wrap", mb: 2, gap: 1 }}>
                  <Typography
                    variant="body1-medium"
                    sx={{
                      color: theme.palette.black.secondary,
                      fontSize: 11,
                    }}
                  >
                    {job.location}
                  </Typography>

                  <Typography
                    variant="body1-medium"
                    sx={{
                      color: theme.palette.black.main,
                      fontSize: 11,
                    }}
                  >
                    Salary: {job.salary?.display ?? "Not Disclosed"}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        ))
      )}
    </Box>
  );
};

export default RecommendedJobsCard;
