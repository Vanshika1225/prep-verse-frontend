import { TextField } from "@mui/material";
import { useState } from "react";

import { resumeBuilderStyles } from "../style";
import type { ResumeTextFieldProps } from "../types";

const ResumeTextField = ({
  value,
  onChange,
  onBlur,
  multiline = false,
  rows,
  maxRows,
  error,
  type = "text",
  min,
  max,
  ariaLabel = "Resume field",
  preserveInputWhitespace = false,
}: ResumeTextFieldProps) => {
  const [inputDraft, setInputDraft] = useState<string | undefined>();
  const fieldValue =
    preserveInputWhitespace && inputDraft !== undefined ? inputDraft : value;

  return (
    <TextField
      fullWidth
      size="small"
      type={type}
      value={fieldValue}
      onChange={(event) => {
        if (preserveInputWhitespace) {
          setInputDraft(event.target.value);
        }
        onChange(event.target.value);
      }}
      onBlur={() => {
        if (preserveInputWhitespace) {
          setInputDraft(undefined);
        }
        onBlur?.();
      }}
      multiline={multiline}
      minRows={rows}
      maxRows={multiline ? (maxRows ?? Math.max(rows ?? 4, 6)) : undefined}
      error={Boolean(error)}
      helperText={error}
      sx={
        multiline
          ? (theme) => resumeBuilderStyles.multilineField(theme)
          : undefined
      }
      slotProps={{ htmlInput: { "aria-label": ariaLabel, min, max } }}
    />
  );
};

export default ResumeTextField;
