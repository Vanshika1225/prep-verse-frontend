import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
// import DescriptionIcon from "@mui/icons-material/Description";
// import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
// import InsightsIcon from "@mui/icons-material/Insights";
import { Box, Container, Typography, useTheme } from "@mui/material";

import { FEATURE_ITEMS } from "../constant";
import {
  exploreButtonStyle,
  featureCard,
  featureIconBox,
  featuresGrid,
  flexColumn,
  sectionHeaderCenter,
  sectionSpacing,
} from "../style";
import type { FeaturesSectionProps } from "../types";

const FeaturesSection = ({ onNavigate }: FeaturesSectionProps) => {
  const theme = useTheme();

  return (
    <Box id="features" component="section" sx={sectionSpacing}>
      <Container
        maxWidth={false}
        sx={{
          maxWidth: "1200px",
          mx: "auto",
        }}
      >
        <Box sx={sectionHeaderCenter}>
          <Typography variant="h4-medium" sx={{ mb: 1.5 }}>
            Everything you need to crack it.
          </Typography>
          <Typography
            variant="body-medium"
            sx={{ color: theme.palette.black.secondary }}
          >
            Powerful tools and features designed to make your preparation
            smarter, faster and more effective.
          </Typography>
        </Box>

        <Box sx={featuresGrid}>
          {FEATURE_ITEMS.map((item) => (
            <Box
              key={item.title}
              sx={featureCard(theme)}
              onClick={() => onNavigate(item.route)}
            >
              <Box sx={flexColumn}>
                <Box sx={featureIconBox(theme)}>{item.icon}</Box>
                <Typography variant="h5-bold" sx={{ mt: 2, mb: 1 }}>
                  {item.title}
                </Typography>
                <Typography
                  variant="body-medium"
                  sx={{ color: theme.palette.black.secondary }}
                >
                  {item.description}
                </Typography>
              </Box>

              <Box sx={exploreButtonStyle}>
                <Typography variant="body-medium">Explore</Typography>
                <ArrowForwardIcon fontSize="small" />
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default FeaturesSection;
