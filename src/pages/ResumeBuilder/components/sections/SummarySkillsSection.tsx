import { Box, Button, Chip, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { Controller, useFormContext, useWatch } from "react-hook-form";

import { resumeBuilderStyles } from "../../style";
import type { ResumeData } from "../../types";
import ResumeTextField from "../ResumeTextField";

const SummarySkillsSection = ({
  section,
}: {
  section: "summary" | "skills";
}) => {
  const { control, setValue } = useFormContext<ResumeData>();
  const skills = useWatch({ control, name: "skills" }) ?? [];
  const [skillInput, setSkillInput] = useState("");
  const [skillError, setSkillError] = useState("");

  if (section === "summary") {
    return (
      <Controller
        name="summary"
        control={control}
        render={({ field }) => (
          <ResumeTextField
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            multiline
            rows={6}
            maxRows={8}
            ariaLabel="Professional summary"
          />
        )}
      />
    );
  }

  const addSkill = () => {
    const skill = skillInput.trim();
    if (!skill) {
      return;
    }

    if (
      skills.some(
        (existingSkill) => existingSkill.toLowerCase() === skill.toLowerCase(),
      )
    ) {
      setSkillError("This skill has already been added.");
      return;
    }

    setValue("skills", [...skills, skill], { shouldDirty: true });
    setSkillInput("");
    setSkillError("");
  };

  return (
    <Box>
      <Typography sx={resumeBuilderStyles.fieldLabel} variant="body-medium">
        Skills
      </Typography>
      <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
        <TextField
          fullWidth
          size="small"
          value={skillInput}
          placeholder="e.g. React, TypeScript, Problem solving"
          error={Boolean(skillError)}
          helperText={
            skillError || "Enter a skill and press Enter or Add skill."
          }
          onChange={(event) => {
            setSkillInput(event.target.value);
            setSkillError("");
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              addSkill();
            }
          }}
          slotProps={{ htmlInput: { "aria-label": "Add a skill" } }}
        />
        <Button
          variant="contained"
          disabled={!skillInput.trim()}
          onClick={addSkill}
          sx={{ flexShrink: 0, minHeight: 40 }}
        >
          Add skill
        </Button>
      </Box>
      {skills.length > 0 && (
        <Box sx={(theme) => resumeBuilderStyles.skillsList(theme)}>
          {skills.map((skill, index) => (
            <Chip
              key={`${skill}-${index}`}
              label={skill}
              onDelete={() =>
                setValue(
                  "skills",
                  skills.filter((_, skillIndex) => skillIndex !== index),
                  { shouldDirty: true },
                )
              }
              color="primary"
              variant="outlined"
            />
          ))}
        </Box>
      )}
      <Typography sx={resumeBuilderStyles.hint} variant="body-secondary-medium">
        Add each skill separately. Select a chip's remove icon to delete it.
      </Typography>
    </Box>
  );
};

export default SummarySkillsSection;
