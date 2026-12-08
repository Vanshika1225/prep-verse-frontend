import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import { Box, Button, Container, Typography, useTheme } from "@mui/material";

import {
  ctaBannerBox,
  ctaWhiteBtn,
  flexColumn,
  launchIconStyle,
  sectionSpacing,
} from "../style";
import type { CtaBannerSectionProps } from "../types";

const CtaBannerSection = ({ onGetStarted }: CtaBannerSectionProps) => {
  const theme = useTheme();

  return (
    <Box component="section" sx={sectionSpacing}>
      <Container
        maxWidth={false}
        sx={{
          maxWidth: "1200px",
          mx: "auto",
        }}
      >
        <Box sx={ctaBannerBox(theme)}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
            <Box sx={launchIconStyle}>
              <RocketLaunchIcon fontSize="large" />
            </Box>
            <Box sx={flexColumn}>
              <Typography
                variant="h4-medium"
                sx={{ color: theme.palette.white.main, mb: 0.75 }}
              >
                Ready to start your journey?
              </Typography>
              <Typography
                variant="body-medium"
                sx={{ color: theme.palette.primary.main100 }}
              >
                Prepare smarter, stay consistent, and track every step toward
                your dream role with PrepVerse.
              </Typography>
            </Box>
          </Box>

          <Button
            sx={ctaWhiteBtn(theme)}
            endIcon={<ArrowForwardIcon />}
            onClick={onGetStarted}
          >
            <Typography variant="body-medium">Get Started Free</Typography>
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default CtaBannerSection;
