import AddRoundedIcon from "@mui/icons-material/AddRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import { Box, Button, Paper, Stack, Typography } from "@mui/material";

import { resumeBuilderStyles } from "../style";
import type { ResumeSectionSidebarType } from "../types";
import { sections } from "../utils/resumeData";

const ResumeSectionsSidebar = ({
  activeSection,
  completedSections,
  invalidSections,
  onSelect,
  onAddCustomSection,
}: ResumeSectionSidebarType) => (
  <Paper sx={resumeBuilderStyles.sectionsSidebar} variant="outlined">
    <Typography sx={resumeBuilderStyles.panelTitle} variant="body-bold">
      Resume sections
    </Typography>
    <Stack spacing={0.5}>
      {sections.map((section) => {
        const complete = completedSections.has(section.key);
        const invalid = invalidSections.has(section.key);
        return (
          <Button
            key={section.key}
            variant="text"
            sx={(theme) =>
              resumeBuilderStyles.sectionButton(
                theme,
                activeSection === section.key,
              )
            }
            onClick={() => onSelect(section.key)}
            endIcon={
              <Box
                sx={(theme) =>
                  resumeBuilderStyles.sectionStatus(
                    theme,
                    complete,
                    invalid,
                    activeSection === section.key,
                  )
                }
                aria-label={
                  complete
                    ? "Section complete"
                    : invalid
                      ? "Section has errors"
                      : "Section incomplete"
                }
              >
                {complete && <CheckRoundedIcon fontSize="inherit" />}
              </Box>
            }
          >
            {section.label}
          </Button>
        );
      })}
    </Stack>
    <Button
      sx={resumeBuilderStyles.addCustomSection}
      startIcon={<AddRoundedIcon />}
      onClick={onAddCustomSection}
    >
      Add Custom Section
    </Button>
    <Box sx={resumeBuilderStyles.proTip}>
      <LightbulbOutlinedIcon color="primary" />
      <Typography variant="body-medium">
        Use clear action verbs and measurable results in your experience.
      </Typography>
    </Box>
  </Paper>
);

export default ResumeSectionsSidebar;
