import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import {
  Box,
  Checkbox,
  Collapse,
  FormControlLabel,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {
  Controller,
  useFormContext,
  useWatch,
} from "react-hook-form";

import { resumeBuilderStyles } from "../../style";
import type { ExperienceSectionProps, ResumeData } from "../../types";
import { validateResumeField } from "../../utils/resumeData";
import ResumeTextField from "../ResumeTextField";
import RichTextEditor from "../RichTextEditor";

import { formatResumeDate, toDateInputValue } from "@/utils/CommonMethods";

const ExperienceSection = ({
  fields,
  expandedEntry,
  onExpandedEntryChange,
  onRemove,
}: ExperienceSectionProps) => {
  const { control, getValues, setValue, trigger } =
    useFormContext<ResumeData>();
  const entries = useWatch({ control, name: "experience" }) ?? [];

  const getRules = (index: number, field: string) => ({
    validate: (value: unknown) =>
      validateResumeField("experience", field, value, getValues(), index),
  });

  const revalidateDates = (index: number) => {
    void trigger([
      `experience.${index}.startDate`,
      `experience.${index}.endDate`,
    ]);
  };

  return (
    <Stack spacing={1.5}>
      {fields.map((item, index) => {
        const entry = entries[index];
        const isExpanded = expandedEntry === index;
        const entryTitle =
          [entry?.role, entry?.company].filter(Boolean).join(" · ") ||
          `Experience ${index + 1}`;
        const startDate = toDateInputValue(entry?.startDate ?? "");
        const endDate = toDateInputValue(entry?.endDate ?? "");
        const isCurrent = entry?.endDate === "Present";

        return (
          <Paper
            sx={resumeBuilderStyles.experienceEntry}
            key={item.id}
            variant="outlined"
          >
            <Box
              sx={(theme) =>
                resumeBuilderStyles.experienceEntryHeading(theme, isExpanded)
              }
              onClick={() => onExpandedEntryChange(isExpanded ? -1 : index)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  onExpandedEntryChange(isExpanded ? -1 : index);
                }
              }}
            >
              <Box
                sx={{ minWidth: 0, flex: 1, pr: 1, overflowWrap: "anywhere" }}
              >
                <Typography variant="body-bold" component="div">
                  {entryTitle}
                </Typography>
                <Typography variant="body-medium" color="text.secondary">
                  {[
                    entry?.company && entry.location,
                    formatResumeDate(entry?.startDate ?? ""),
                    formatResumeDate(entry?.endDate ?? ""),
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </Typography>
              </Box>
              <Box
                sx={(theme) =>
                  resumeBuilderStyles.experienceEntryActions(theme)
                }
              >
                <ExpandMoreRoundedIcon
                  sx={resumeBuilderStyles.expandIcon(isExpanded)}
                  fontSize="small"
                />
                <IconButton
                  aria-label="Remove experience"
                  color="error"
                  onClick={(event) => {
                    event.stopPropagation();
                    onRemove(index);
                    onExpandedEntryChange(Math.max(0, index - 1));
                  }}
                  size="small"
                >
                  <DeleteOutlineRoundedIcon fontSize="small" />
                </IconButton>
              </Box>
            </Box>

            <Collapse in={isExpanded} timeout="auto">
              <Box sx={resumeBuilderStyles.experienceForm}>
                <Box sx={resumeBuilderStyles.formGrid}>
                  <Box>
                    <Typography
                      sx={[
                        resumeBuilderStyles.fieldLabel,
                        resumeBuilderStyles.requiredLabel,
                      ]}
                      variant="body-medium"
                    >
                      Job title
                    </Typography>
                    <Controller
                      name={`experience.${index}.role`}
                      control={control}
                      rules={getRules(index, "role")}
                      render={({ field, fieldState }) => (
                        <ResumeTextField
                          value={field.value}
                          onChange={field.onChange}
                          onBlur={field.onBlur}
                          error={fieldState.error?.message}
                          ariaLabel="Job title"
                        />
                      )}
                    />
                  </Box>
                  <Box />
                  <Box>
                    <Typography
                      sx={[
                        resumeBuilderStyles.fieldLabel,
                        resumeBuilderStyles.requiredLabel,
                      ]}
                      variant="body-medium"
                    >
                      Company
                    </Typography>
                    <Controller
                      name={`experience.${index}.company`}
                      control={control}
                      rules={getRules(index, "company")}
                      render={({ field, fieldState }) => (
                        <ResumeTextField
                          value={field.value}
                          onChange={field.onChange}
                          onBlur={field.onBlur}
                          error={fieldState.error?.message}
                          ariaLabel="Company"
                        />
                      )}
                    />
                  </Box>
                  <Box>
                    <Typography
                      sx={resumeBuilderStyles.fieldLabel}
                      variant="body-medium"
                    >
                      Location
                    </Typography>
                    <Controller
                      name={`experience.${index}.location`}
                      control={control}
                      rules={getRules(index, "location")}
                      render={({ field, fieldState }) => (
                        <ResumeTextField
                          value={field.value}
                          onChange={field.onChange}
                          onBlur={field.onBlur}
                          error={fieldState.error?.message}
                          ariaLabel="Location"
                        />
                      )}
                    />
                  </Box>
                  <Box>
                    <Typography
                      sx={[
                        resumeBuilderStyles.fieldLabel,
                        resumeBuilderStyles.requiredLabel,
                      ]}
                      variant="body-medium"
                    >
                      Start date
                    </Typography>
                    <Controller
                      name={`experience.${index}.startDate`}
                      control={control}
                      rules={getRules(index, "startDate")}
                      render={({ field, fieldState }) => (
                        <TextField
                          fullWidth
                          size="small"
                          type="date"
                          error={Boolean(fieldState.error)}
                          helperText={fieldState.error?.message}
                          value={toDateInputValue(field.value)}
                          slotProps={{
                            htmlInput: {
                              "aria-label": "Start date",
                              max: endDate || undefined,
                            },
                          }}
                          onBlur={field.onBlur}
                          onChange={(event) => {
                            field.onChange(event.target.value);
                            revalidateDates(index);
                          }}
                        />
                      )}
                    />
                  </Box>
                  <Box>
                    <Typography
                      sx={resumeBuilderStyles.fieldLabel}
                      variant="body-medium"
                    >
                      End date
                    </Typography>
                    <Controller
                      name={`experience.${index}.endDate`}
                      control={control}
                      rules={getRules(index, "endDate")}
                      render={({ field, fieldState }) => (
                        <TextField
                          fullWidth
                          size="small"
                          type="date"
                          error={Boolean(fieldState.error)}
                          helperText={fieldState.error?.message}
                          value={toDateInputValue(field.value)}
                          disabled={isCurrent}
                          slotProps={{
                            htmlInput: {
                              "aria-label": "End date",
                              min: startDate || undefined,
                            },
                          }}
                          onBlur={field.onBlur}
                          onChange={(event) => {
                            field.onChange(event.target.value);
                            revalidateDates(index);
                          }}
                        />
                      )}
                    />
                    <FormControlLabel
                      sx={resumeBuilderStyles.currentlyWorking}
                      control={
                        <Checkbox
                          checked={isCurrent}
                          onChange={(event) => {
                            setValue(
                              `experience.${index}.endDate`,
                              event.target.checked ? "Present" : "",
                              { shouldDirty: true },
                            );
                            revalidateDates(index);
                          }}
                          size="small"
                        />
                      }
                      label="Currently working"
                    />
                  </Box>
                </Box>

                <Box sx={resumeBuilderStyles.experienceDescription}>
                  <Typography
                    sx={[
                      resumeBuilderStyles.fieldLabel,
                      resumeBuilderStyles.requiredLabel,
                    ]}
                    variant="body-medium"
                  >
                    Job description / achievements
                  </Typography>
                  <Controller
                    name={`experience.${index}.description`}
                    control={control}
                    rules={getRules(index, "description")}
                    render={({ field, fieldState }) => (
                      <RichTextEditor
                        value={field.value}
                        error={fieldState.error?.message}
                        onChange={field.onChange}
                      />
                    )}
                  />
                </Box>
              </Box>
            </Collapse>
          </Paper>
        );
      })}
    </Stack>
  );
};

export default ExperienceSection;
