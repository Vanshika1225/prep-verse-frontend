import CodeIcon from "@mui/icons-material/Code";
import { Box, Container, Typography, useTheme } from "@mui/material";

import {
  brandIconBox,
  brandRow,
  flexColumn,
  footerGrid,
  footerLink,
  footerStyle,
  footerWrapper,
} from "../style";
import type { LandingFooterProps } from "../types";

const LandingFooter = ({
  onNavigate,
  onScrollToSection,
}: LandingFooterProps) => {
  const theme = useTheme();

  return (
    <Box component="footer" sx={footerWrapper(theme)}>
      <Container
        maxWidth={false}
        sx={{
          maxWidth: "1000px",
          mx: "auto",
        }}
      >
        <Box sx={footerGrid}>
          <Box
            sx={{
              ...flexColumn,
              alignItems: "start",
            }}
          >
            <Box sx={brandRow} onClick={() => onScrollToSection("hero")}>
              <Box sx={brandIconBox(theme)}>
                <CodeIcon fontSize="small" />
              </Box>
              <Typography variant="h5-bold">PrepVerse</Typography>
            </Box>
            <Typography
              variant="body-medium"
              sx={{ color: theme.palette.black.secondary, mt: 1.5 }}
            >
              One platform for everything you need to crack interviews and build
              your dream career.
            </Typography>
          </Box>

          <Box>
            <Typography variant="body-medium" sx={{ mb: 1.5 }}>
              Product
            </Typography>
            <Typography
              variant="body-medium"
              sx={footerLink(theme)}
              onClick={() => onScrollToSection("features")}
            >
              Features
            </Typography>
            <Typography
              variant="body-medium"
              sx={footerLink(theme)}
              onClick={() => onScrollToSection("roadmaps")}
            >
              Roadmaps
            </Typography>
            <Typography
              variant="body-medium"
              sx={footerLink(theme)}
              onClick={() => onNavigate("/job-openings")}
            >
              Job Openings
            </Typography>
            <Typography
              variant="body-medium"
              sx={footerLink(theme)}
              onClick={() => onNavigate("/study-planner")}
            >
              Study Planner
            </Typography>
          </Box>

          <Box>
            <Typography variant="body-medium" sx={{ mb: 1.5 }}>
              Resources
            </Typography>
            {[
              { label: "DSA Sheets", path: "/practice/patterns" },
              { label: "Contests", path: "/practice/contests" },
              // { label: "Resume Templates", path: "/resume-builder" },
              { label: "Notes & Docs", path: "/notes" },
            ].map((item) => (
              <Typography
                key={item.label}
                variant="body-medium"
                sx={footerLink(theme)}
                onClick={() => onNavigate(item.path)}
              >
                {item.label}
              </Typography>
            ))}
          </Box>
        </Box>

        <Box sx={footerStyle}>
          <Typography
            variant="body1-medium"
            sx={{ color: theme.palette.black.secondary }}
          >
            © {new Date().getFullYear()} PrepVerse. All rights reserved.
          </Typography>
          <Typography
            variant="body1-medium"
            sx={{ color: theme.palette.black.secondary }}
          >
            Built for focused preparation.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default LandingFooter;
