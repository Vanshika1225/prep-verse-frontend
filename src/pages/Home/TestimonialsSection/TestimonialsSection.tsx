import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import {
  Avatar,
  Box,
  Container,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Skeleton,
  Typography,
  useTheme,
} from "@mui/material";
import { useState } from "react";

import {
  arrowButtonStyleWRapper,
  carouselArrowBtn,
  flexColumn,
  sectionSpacing,
  testimonialCard,
  testimonialsGrid,
} from "../style";
import type { TestimonialsSectionProps } from "../types";

const ITEMS_PER_PAGE = 4;

const TestimonialsSection = ({
  testimonials,
  isLoading,
}: TestimonialsSectionProps) => {
  const theme = useTheme();
  const [page, setPage] = useState(0);
  const [allOpen, setAllOpen] = useState(false);

  const totalPages = Math.max(
    1,
    Math.ceil(testimonials.length / ITEMS_PER_PAGE),
  );
  const visibleItems = testimonials.slice(
    page * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE + ITEMS_PER_PAGE,
  );

  return (
    <Box id="testimonials" component="section" sx={sectionSpacing}>
      <Container
        maxWidth={false}
        sx={{
          maxWidth: "1200px",
          mx: "auto",
        }}
      >
        <Box sx={{ ...flexColumn, alignItems: "center", mb: 4 }}>
          <Typography
            variant="body-medium"
            sx={{ color: theme.palette.primary.main }}
          >
            Learner Success Stories
          </Typography>
          <Typography variant="h4-medium">
            Loved by learners everywhere
          </Typography>
        </Box>

        <Box sx={testimonialsGrid}>
          {isLoading
            ? Array.from({ length: 4 }).map((_, idx) => (
                <Skeleton key={idx} variant="rounded" height={200} />
              ))
            : visibleItems.map((item) => (
                <Box key={item._id} sx={testimonialCard(theme)}>
                  <Box>
                    <FormatQuoteIcon
                      sx={{ color: theme.palette.primary.main, mb: 1 }}
                    />
                    <Typography
                      variant="body-medium"
                      sx={{ color: theme.palette.appText.main }}
                    >
                      "{item.quote}"
                    </Typography>
                  </Box>

                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                    <Avatar
                      src={item.avatarUrl}
                      alt={item.name}
                      sx={{
                        bgcolor: theme.palette.primary.main100,
                        color: theme.palette.primary.main,
                      }}
                    >
                      {item.name.charAt(0)}
                    </Avatar>
                    <Box sx={flexColumn}>
                      <Typography variant="body-medium">{item.name}</Typography>
                      <Typography
                        variant="caption"
                        sx={{ color: theme.palette.black.secondary }}
                      >
                        {item.role}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              ))}
        </Box>

        {totalPages > 1 && (
          <Box sx={arrowButtonStyleWRapper}>
            <IconButton
              aria-label="Previous testimonials"
              sx={carouselArrowBtn(theme)}
              onClick={() => setPage((p) => (p === 0 ? totalPages - 1 : p - 1))}
            >
              <ArrowBackIcon fontSize="small" />
            </IconButton>

            <Box sx={{ display: "flex", gap: 0.75 }}>
              {Array.from({ length: totalPages }).map((_, idx) => (
                <Box
                  key={idx}
                  onClick={() => setPage(idx)}
                  sx={{
                    width: page === idx ? 20 : 8,
                    height: 8,
                    borderRadius: "999px",
                    bgcolor:
                      page === idx
                        ? theme.palette.primary.main
                        : theme.palette.border.main,
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                />
              ))}
            </Box>

            <IconButton
              aria-label="Next testimonials"
              sx={carouselArrowBtn(theme)}
              onClick={() => setPage((p) => (p + 1) % totalPages)}
            >
              <ArrowForwardIcon fontSize="small" />
            </IconButton>
          </Box>
        )}
      </Container>

      <Dialog
        open={allOpen}
        onClose={() => setAllOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          <Typography variant="h5-bold">Learner Success Stories</Typography>
        </DialogTitle>
        <DialogContent dividers>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 2,
            }}
          >
            {testimonials.map((item) => (
              <Box key={item._id} sx={testimonialCard(theme)}>
                <Typography
                  variant="body-medium"
                  sx={{ color: theme.palette.appText.main }}
                >
                  "{item.quote}"
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: theme.palette.black.secondary }}
                >
                  {item.name} — {item.role}
                </Typography>
              </Box>
            ))}
          </Box>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default TestimonialsSection;
