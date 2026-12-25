import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import {
  Box,
  Collapse,
  IconButton,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {
  Controller,
  useFormContext,
  useWatch,
  type FieldPath,
} from "react-hook-form";

import { resumeBuilderStyles } from "../../style";
import type {
  RepeatEntriesSectionProps,
  RepeatEntry,
  ResumeData,
} from "../../types";
import {
  entryFields,
  getFieldLabel,
  sections,
  validateResumeField,
} from "../../utils/resumeData";
import ResumeTextField from "../ResumeTextField";

import {
  shiftCalendarYear,
  splitLines,
  toDateInputValue,
} from "@/utils/CommonMethods";

const languageProficiencyOptions = [
  "Basic",
  "Conversational",
  "Professional",
  "Fluent",
  "Native",
];

const RepeatEntriesSection = ({
  section,
  fields,
  expandedEntry,
  onExpandedEntryChange,
  onRemove,
}: RepeatEntriesSectionProps) => {
  const { control, getValues, trigger } = useFormContext<ResumeData>();
  const entries = (useWatch({ control, name: section }) ?? []) as RepeatEntry[];
  const sectionLabel =
    sections.find((item) => item.key === section)?.label ?? section;

  const revalidateRelatedFields = (index: number, field: string) => {
    if (field === "startDate" || field === "endDate") {
      void trigger([
        `${section}.${index}.startDate` as FieldPath<ResumeData>,
        `${section}.${index}.endDate` as FieldPath<ResumeData>,
      ]);
    }
    if (section === "customSections" && field === "title") {
      const titles = getValues("customSections").map(
        (_, i) => `customSections.${i}.title` as FieldPath<ResumeData>,
      );
      if (titles.length > 0) {
        void trigger(titles);
      }
    }
  };

  return (
    <Stack spacing={2}>
      {fields.map((item, index) => {
        const entry = entries[index];
        const startDate = toDateInputValue(
          entry && "startDate" in entry ? entry.startDate : "",
        );
        const endDate = toDateInputValue(
          entry && "endDate" in entry ? entry.endDate : "",
        );

        return (
          <Paper
            sx={resumeBuilderStyles.entry}
            key={item.id}
            variant="outlined"
          >
            <Box sx={resumeBuilderStyles.entryHeading}>
              <Box
                sx={resumeBuilderStyles.entryToggle}
                onClick={() =>
                  onExpandedEntryChange(expandedEntry === index ? -1 : index)
                }
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    onExpandedEntryChange(expandedEntry === index ? -1 : index);
                  }
                }}
                role="button"
                tabIndex={0}
              >
                <Typography variant="body-bold">
                  {(entry
                    ? entryFields[section]
                        .slice(0, 2)
                        .map((field) => entry[field as keyof RepeatEntry])
                        .filter(Boolean)
                        .join(" · ")
                    : "") || `${sectionLabel} ${index + 1}`}
                </Typography>
                <ExpandMoreRoundedIcon
                  sx={resumeBuilderStyles.expandIcon(expandedEntry === index)}
                  fontSize="small"
                />
              </Box>
              <IconButton
                aria-label="Remove section item"
                color="error"
                onClick={() => onRemove(index)}
                size="small"
              >
                <DeleteOutlineRoundedIcon fontSize="small" />
              </IconButton>
            </Box>
            <Collapse in={expandedEntry === index} timeout="auto">
              <Box sx={resumeBuilderStyles.formGrid}>
                {entryFields[section].map((field) => {
                  const isLongText = [
                    "description",
                    "details",
                    "content",
                  ].includes(field);
                  const isTechnologies = field === "technologies";
                  const isDateField =
                    field === "date" ||
                    field === "startDate" ||
                    field === "endDate";
                  const isLanguageProficiency =
                    section === "languages" && field === "proficiency";
                  const minDate =
                    field === "endDate"
                      ? section === "education"
                        ? shiftCalendarYear(startDate, 1)
                        : startDate
                      : undefined;
                  const maxDate =
                    field === "startDate" && endDate
                      ? section === "education"
                        ? shiftCalendarYear(endDate, -1)
                        : endDate
                      : undefined;
                  const label = getFieldLabel(section, field);
                  const fieldName =
                    `${section}.${index}.${field}` as FieldPath<ResumeData>;

                  return (
                    <Box
                      sx={
                        isLongText
                          ? resumeBuilderStyles.formFieldWide
                          : undefined
                      }
                      key={field}
                    >
                      <Typography
                        sx={resumeBuilderStyles.fieldLabel}
                        variant="body-medium"
                      >
                        {label}
                      </Typography>
                      <Controller
                        name={fieldName}
                        control={control}
                        rules={{
                          validate: (value) =>
                            validateResumeField(
                              section,
                              field,
                              value,
                              getValues(),
                              index,
                            ),
                        }}
                        render={({ field: inputField, fieldState }) => {
                          const rawValue = inputField.value;
                          const value = isTechnologies
                            ? Array.isArray(rawValue)
                              ? rawValue.join(", ")
                              : ""
                            : typeof rawValue === "string"
                              ? rawValue
                              : "";
                          const errorMessage = fieldState.error?.message;

                          if (isLanguageProficiency) {
                            return (
                              <TextField
                                select
                                fullWidth
                                size="small"
                                value={value}
                                error={Boolean(errorMessage)}
                                helperText={errorMessage}
                                onBlur={inputField.onBlur}
                                onChange={(event) =>
                                  inputField.onChange(event.target.value)
                                }
                                slotProps={{
                                  select: {
                                    displayEmpty: true,
                                    "aria-label": label,
                                  },
                                }}
                              >
                                <MenuItem value="">Select proficiency</MenuItem>
                                {value &&
                                  !languageProficiencyOptions.includes(
                                    value,
                                  ) && (
                                    <MenuItem value={value}>{value}</MenuItem>
                                  )}
                                {languageProficiencyOptions.map((option) => (
                                  <MenuItem key={option} value={option}>
                                    {option}
                                  </MenuItem>
                                ))}
                              </TextField>
                            );
                          }

                          return (
                            <ResumeTextField
                              value={
                                isDateField ? toDateInputValue(value) : value
                              }
                              type={
                                isDateField
                                  ? "date"
                                  : field === "url"
                                    ? "url"
                                    : "text"
                              }
                              onChange={(nextValue) => {
                                inputField.onChange(
                                  isTechnologies
                                    ? splitLines(nextValue)
                                    : nextValue,
                                );
                                revalidateRelatedFields(index, field);
                              }}
                              onBlur={inputField.onBlur}
                              multiline={isLongText}
                              rows={isLongText ? 3 : undefined}
                              error={errorMessage}
                              min={minDate ?? undefined}
                              max={maxDate ?? undefined}
                              ariaLabel={label}
                              preserveInputWhitespace={isTechnologies}
                            />
                          );
                        }}
                      />
                    </Box>
                  );
                })}
              </Box>
            </Collapse>
          </Paper>
        );
      })}
    </Stack>
  );
};

export default RepeatEntriesSection;
