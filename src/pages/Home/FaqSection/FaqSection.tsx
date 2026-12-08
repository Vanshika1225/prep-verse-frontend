import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Container,
  Skeleton,
  Typography,
  useTheme,
} from "@mui/material";
import { useState } from "react";

import { faqAccordion, faqLayout, flexColumn, tintedSection } from "../style";
import type { FaqSectionProps } from "../types";

const FaqSection = ({ faqs, isLoading }: FaqSectionProps) => {
  const theme = useTheme();
  const [expandedId, setExpandedId] = useState<string | false>(
    faqs[0]?._id ?? false,
  );

  return (
    <Box id="faq" component="section" sx={tintedSection(theme)}>
      <Container
        maxWidth={false}
        sx={{
          maxWidth: "1200px",
          mx: "auto",
        }}
      >
        <Box sx={faqLayout}>
          <Box sx={{ ...flexColumn, my: "auto" }}>
            <Typography
              variant="body-medium"
              sx={{ color: theme.palette.primary.main }}
            >
              Frequently Asked Questions
            </Typography>
            <Typography variant="h4-medium" sx={{ mt: 1, mb: 1.5 }}>
              Have questions? We've got answers.
            </Typography>
            <Typography
              variant="body-medium"
              sx={{ color: theme.palette.black.secondary }}
            >
              Everything you need to know about practicing DSA, following
              roadmaps, and tracking your job applications on PrepVerse.
            </Typography>
          </Box>

          <Box>
            {isLoading
              ? Array.from({ length: 5 }).map((_, idx) => (
                  <Skeleton
                    key={idx}
                    variant="rounded"
                    height={56}
                    sx={{ mb: 1.5 }}
                  />
                ))
              : faqs.map((faq) => (
                  <Accordion
                    key={faq._id}
                    expanded={expandedId === faq._id}
                    onChange={(_, isExpanded) =>
                      setExpandedId(isExpanded ? faq._id : false)
                    }
                    sx={faqAccordion(theme)}
                  >
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <Typography variant="body-medium">
                        {faq.question}
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography
                        variant="body-medium"
                        sx={{ color: theme.palette.black.secondary }}
                      >
                        {faq.answer}
                      </Typography>
                    </AccordionDetails>
                  </Accordion>
                ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default FaqSection;
