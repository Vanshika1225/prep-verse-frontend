import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { Alert, Box, Button, Paper, useTheme } from "@mui/material";
import { useState } from "react";
import { FormProvider, useForm, useWatch } from "react-hook-form";

import { resumeBuilderStyles } from "../style";
import type { ResumeData, SectionKey } from "../types";
import { exportResumeToPdf } from "../utils/exportResumePdf";
import {
  blankEntries,
  getFirstInvalidEntryIndex,
  getInitialResume,
  hasEntryValues,
  hasFormErrors,
  isRepeatSection,
  isSectionInvalid,
  sectionHasContent,
  sections,
} from "../utils/resumeData";

import ResumeBuilderToolbar from "./ResumeBuilderToolbar";
import ResumePreview from "./ResumePreview";
import ResumeSectionsSidebar from "./ResumeSectionsSidebar";
import ResumeSectionForm from "./sections/ResumeSectionForm";

import { useSaveResumeMutation } from "@/services/resumeBuilderApi";

const ResumeBuilderEditor = ({
  initialResume,
  loadError,
}: {
  initialResume: ResumeData | null | undefined;
  loadError: boolean;
}) => {
  const theme = useTheme();
  const methods = useForm<ResumeData>({
    defaultValues: getInitialResume(initialResume),
    mode: "onTouched",
    reValidateMode: "onChange",
  });
  const {
    control,
    getValues,
    setValue,
    reset,
    trigger,
    formState: { errors },
  } = methods;
  const resume = useWatch({ control }) as ResumeData;

  const [activeSection, setActiveSection] = useState<SectionKey>("experience");
  const [expandedEntry, setExpandedEntry] = useState(0);
  const [saveError, setSaveError] = useState("");
  const [downloadError, setDownloadError] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);
  const [saveResume, { isLoading: isSaving }] = useSaveResumeMutation();

  const sectionData = (): Partial<ResumeData> => {
    const values = getValues();
    const data: Partial<ResumeData> = {
      template: values.template,
      [activeSection]: isRepeatSection(activeSection)
        ? values[activeSection].filter(hasEntryValues)
        : values[activeSection],
    };
    return data;
  };

  const handleContinue = async () => {
    setSaveError("");
    const isValid = await trigger(activeSection);

    if (!isValid) {
      if (isRepeatSection(activeSection)) {
        const firstInvalidIndex = getFirstInvalidEntryIndex(
          getValues(),
          activeSection,
        );
        if (firstInvalidIndex >= 0) {
          setExpandedEntry(firstInvalidIndex);
        }
      }
      return;
    }

    try {
      await saveResume(sectionData()).unwrap();
    } catch {
      setSaveError(
        "Could not save this section. Check your connection and try again.",
      );
      return;
    }

    const currentIndex = sections.findIndex(
      (section) => section.key === activeSection,
    );
    const nextSection = sections[currentIndex + 1];
    if (nextSection) {
      setActiveSection(nextSection.key);
      setExpandedEntry(0);
    }
  };

  const handleCancel = () => {
    reset(getInitialResume(initialResume));
    setExpandedEntry(0);
    setSaveError("");
  };

  const addCustomSection = () => {
    const current = getValues("customSections");
    setExpandedEntry(current.length);
    setValue(
      "customSections",
      [...current, structuredClone(blankEntries.customSections) as never],
      { shouldDirty: true },
    );
    setActiveSection("customSections");
  };

  const invalidSections = new Set(
    sections
      .filter((section) => isSectionInvalid(resume, section.key))
      .map((section) => section.key),
  );
  const completedSections = new Set(
    sections
      .filter(
        (section) =>
          sectionHasContent(resume, section.key) &&
          !invalidSections.has(section.key),
      )
      .map((section) => section.key),
  );

  const handleDownload = async () => {
    const preview = document.getElementById("resume-preview");
    if (!preview) {
      setDownloadError(
        "Could not find the resume preview. Please refresh and try again.",
      );
      return;
    }

    setDownloadError("");
    setIsDownloading(true);
    try {
      await exportResumeToPdf(preview, {
        template: resume.template,
        fileName: resume.profile.name,
        backgroundColor: theme.palette.common.white,
      });
    } catch {
      setDownloadError("Could not download the resume PDF. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  const saveButtonLabel = isSaving
    ? "Saving..."
    : activeSection === "customSections"
      ? "Save section"
      : "Save & Continue";

  return (
    <FormProvider {...methods}>
      <Box sx={resumeBuilderStyles.page}>
        <ResumeBuilderToolbar
          template={resume.template}
          onTemplateChange={(template) =>
            setValue("template", template, { shouldDirty: true })
          }
          onDownload={() => void handleDownload()}
          isDownloading={isDownloading}
        />

        {loadError && (
          <Alert severity="error">
            Could not load your saved resume. Please refresh and try again.
          </Alert>
        )}
        {saveError && <Alert severity="error">{saveError}</Alert>}
        {downloadError && <Alert severity="error">{downloadError}</Alert>}
        {hasFormErrors(errors[activeSection]) && (
          <Alert severity="error">
            Please fix the highlighted fields before continuing.
          </Alert>
        )}

        <Box sx={resumeBuilderStyles.workspace}>
          <ResumeSectionsSidebar
            activeSection={activeSection}
            completedSections={completedSections}
            invalidSections={invalidSections}
            onSelect={(section) => {
              setActiveSection(section);
              setSaveError("");
            }}
            onAddCustomSection={addCustomSection}
          />

          <Paper sx={resumeBuilderStyles.editor} variant="outlined">
            <ResumeSectionForm
              activeSection={activeSection}
              expandedEntry={expandedEntry}
              onExpandedEntryChange={setExpandedEntry}
            />
            <Box sx={resumeBuilderStyles.saveRow}>
              <Button variant="outlined" onClick={handleCancel}>
                Cancel
              </Button>
              <Button
                variant="contained"
                onClick={() => void handleContinue()}
                disabled={isSaving}
                endIcon={<ArrowForwardRoundedIcon />}
              >
                {saveButtonLabel}
              </Button>
            </Box>
          </Paper>

          <ResumePreview resume={resume} />
        </Box>
      </Box>
    </FormProvider>
  );
};

export default ResumeBuilderEditor;
