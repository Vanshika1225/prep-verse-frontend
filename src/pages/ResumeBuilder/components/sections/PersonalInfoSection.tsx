import { Box, Typography } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";

import { resumeBuilderStyles } from "../../style";
import type { ResumeData } from "../../types";
import { validateResumeField } from "../../utils/resumeData";
import ResumeTextField from "../ResumeTextField";

const profileFields: [keyof ResumeData["profile"], string][] = [
  ["name", "Full name"],
  ["title", "Professional title"],
  ["email", "Email"],
  ["phone", "Phone"],
  ["location", "Location"],
  ["linkedin", "LinkedIn URL"],
  ["github", "GitHub URL"],
  ["website", "Portfolio URL"],
];

const urlProfileFields = new Set<keyof ResumeData["profile"]>([
  "linkedin",
  "github",
  "website",
]);

const PersonalInfoSection = () => {
  const { control, getValues, trigger, formState } =
    useFormContext<ResumeData>();

  return (
    <Box sx={resumeBuilderStyles.formGrid}>
      {profileFields.map(([field, label]) => (
        <Box key={field}>
          <Typography sx={resumeBuilderStyles.fieldLabel} variant="body-medium">
            {label}
          </Typography>
          <Controller
            name={`profile.${field}`}
            control={control}
            rules={{
              validate: (value) =>
                validateResumeField("profile", field, value, getValues()),
            }}
            render={({ field: inputField, fieldState }) => (
              <ResumeTextField
                value={inputField.value}
                onChange={(value) => {
                  inputField.onChange(value);
                  if (field !== "name" && formState.errors.profile?.name) {
                    void trigger("profile.name");
                  }
                }}
                onBlur={inputField.onBlur}
                error={fieldState.error?.message}
                type={urlProfileFields.has(field) ? "url" : "text"}
                ariaLabel={label}
              />
            )}
          />
        </Box>
      ))}
    </Box>
  );
};

export default PersonalInfoSection;
