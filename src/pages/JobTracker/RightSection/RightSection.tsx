import { Box } from "@mui/material";

import { flexColumn } from "../style";

import { ApplicationOverview } from "./ApplicationOverview";
import { ApplicationProgress } from "./ApplicationProgress";
import { UpcomingInterviews } from "./UpcomingInterviews";

export const RightSection = () => {
  return (
    <Box
      sx={{
        ...flexColumn,
        gap: 2,
        width: "100%",
        "@media (min-width: 768px) and (max-width: 1199.95px)": {
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          alignItems: "start",
          "& > :last-child": {
            gridColumn: "1 / -1",
          },
        },
      }}
    >
      <ApplicationOverview />
      <ApplicationProgress />
      <UpcomingInterviews />
    </Box>
  );
};
