import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import {
  Box,
  Button,
  CardActionArea,
  Dialog,
  DialogContent,
  DialogTitle,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { useState } from "react";

import {
  flexColumn,
  resumeBuilderStyles,
  resumeBuilderToolbarOtherStyle,
} from "../style";
import type { ResumeBuilderToolbar as ResumeBuilderToolbarProps } from "../types";
import { resumeTemplates } from "../utils/resumeData";

const ResumeBuilderToolbar = ({
  template,
  onTemplateChange,
  onDownload,
  isDownloading,
}: ResumeBuilderToolbarProps) => {
  const [galleryOpen, setGalleryOpen] = useState(false);

  return (
    <Box sx={resumeBuilderStyles.pageHeader}>
      <Box sx={resumeBuilderStyles.pageTitle}>
        <Typography variant="h5-bold">Resume Builder</Typography>
        <Typography color="text.secondary" variant="body-medium">
          Create an ATS-friendly resume that stands out.
        </Typography>
      </Box>
      <Stack sx={resumeBuilderStyles.toolbar} direction="row" spacing={1}>
        <Button
          sx={resumeBuilderStyles.templatePicker}
          variant="outlined"
          startIcon={<ArticleOutlinedIcon />}
          endIcon={<ExpandMoreRoundedIcon />}
          onClick={() => setGalleryOpen(true)}
        >
          <Box sx={resumeBuilderStyles.templateLabel}>
            <Typography variant="body-medium" color="text.secondary">
              Choose Template
            </Typography>
            <Typography variant="body-medium">
              {resumeTemplates.find((item) => item.id === template)?.name ??
                "Modern Pro"}
            </Typography>
          </Box>
        </Button>
        <Dialog
          open={galleryOpen}
          onClose={() => setGalleryOpen(false)}
          fullWidth
          maxWidth="md"
        >
          <DialogTitle>Choose a resume template</DialogTitle>
          <DialogContent>
            <Box sx={resumeBuilderStyles.templateGallery}>
              {resumeTemplates.map((item) => (
                <Paper
                  sx={(theme) =>
                    resumeBuilderStyles.templateOption(
                      theme,
                      template === item.id,
                    )
                  }
                  key={item.id}
                  variant="outlined"
                >
                  <CardActionArea
                    onClick={() => {
                      onTemplateChange(item.id);
                      setGalleryOpen(false);
                    }}
                  >
                    <Box
                      sx={(theme) =>
                        resumeBuilderStyles.templateCardPreview(theme, item.id)
                      }
                      aria-hidden="true"
                    >
                      <Box
                        sx={(theme) =>
                          resumeBuilderStyles.templateSamplePage(theme, item.id)
                        }
                      >
                        <Box
                          sx={(theme) =>
                            resumeBuilderStyles.templateSampleHeader(
                              theme,
                              item.id,
                            )
                          }
                        >
                          <Box
                            component="span"
                            sx={(theme) =>
                              resumeBuilderStyles.templateSampleHeaderLine(
                                theme,
                                item.id,
                                true,
                              )
                            }
                          />
                          <Box
                            component="span"
                            sx={(theme) =>
                              resumeBuilderStyles.templateSampleHeaderLine(
                                theme,
                                item.id,
                              )
                            }
                          />
                        </Box>
                        <Box
                          sx={resumeBuilderStyles.templateSampleContent(
                            item.id,
                          )}
                        >
                          <Box
                            sx={(theme) =>
                              resumeBuilderStyles.templateSampleAside(
                                theme,
                                item.id,
                              )
                            }
                          >
                            {[0, 1, 2].map((line) => (
                              <Box
                                component="span"
                                key={line}
                                sx={(theme) =>
                                  resumeBuilderStyles.templateSampleAsideLine(
                                    theme,
                                    item.id,
                                  )
                                }
                              />
                            ))}
                          </Box>
                          <Box sx={resumeBuilderStyles.templateSampleMain}>
                            {[0, 1, 2, 3].map((line) => (
                              <Box
                                component="span"
                                key={line}
                                sx={(theme) =>
                                  resumeBuilderStyles.templateSampleMainLine(
                                    theme,
                                    line,
                                  )
                                }
                              />
                            ))}
                          </Box>
                        </Box>
                      </Box>
                    </Box>
                    <Box sx={resumeBuilderToolbarOtherStyle}>
                      <Box sx={flexColumn}>
                        <Typography variant="body-medium">
                          {item.name}
                        </Typography>
                        <Typography
                          variant="body-medium"
                          color="text.secondary"
                        >
                          {item.description}
                        </Typography>
                      </Box>
                      {template === item.id && (
                        <CheckRoundedIcon color="primary" fontSize="small" />
                      )}
                    </Box>
                  </CardActionArea>
                </Paper>
              ))}
            </Box>
          </DialogContent>
        </Dialog>
        <Button
          variant="outlined"
          startIcon={<DownloadRoundedIcon />}
          onClick={onDownload}
          disabled={isDownloading}
        >
          {isDownloading ? "Downloading..." : "Download PDF"}
        </Button>
      </Stack>
    </Box>
  );
};

export default ResumeBuilderToolbar;
