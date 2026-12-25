import AddRoundedIcon from "@mui/icons-material/AddRounded";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import { Box, Button, Divider, Typography } from "@mui/material";
import {
  useFieldArray,
  useFormContext,
  type FieldArrayWithId,
} from "react-hook-form";

import { resumeBuilderStyles } from "../../style";
import type {
  RepeatSection,
  ResumeData,
  ResumeSectionFormProps,
  SectionKey,
} from "../../types";
import { blankEntries, isRepeatSection, sections } from "../../utils/resumeData";

import ExperienceSection from "./ExperienceSection";
import PersonalInfoSection from "./PersonalInfoSection";
import RepeatEntriesSection from "./RepeatEntriesSection";
import SummarySkillsSection from "./SummarySkillsSection";

const SectionHeader = ({
  activeSection,
  onAdd,
}: {
  activeSection: SectionKey;
  onAdd?: (() => void) | undefined;
}) => {
  const sectionLabel = sections.find(
    (section) => section.key === activeSection,
  )?.label;

  return (
    <>
      <Box sx={resumeBuilderStyles.editorHeading}>
        <Box sx={resumeBuilderStyles.editorTitle}>
          <Typography variant="h6-bold">{sectionLabel}</Typography>
          <Typography variant="body-medium" color="text.secondary">
            Your entries are private to your account.
          </Typography>
        </Box>
        {onAdd ? (
          <Button
            sx={resumeBuilderStyles.addEntryButton}
            startIcon={<AddRoundedIcon />}
            onClick={onAdd}
            variant="contained"
          >
            Add {activeSection === "experience" ? "Experience" : sectionLabel}
          </Button>
        ) : activeSection === "profile" ? (
          <PersonOutlineRoundedIcon color="primary" />
        ) : null}
      </Box>
      <Divider sx={{ my: 2 }} />
    </>
  );
};

const RepeatSectionBody = ({
  section,
  expandedEntry,
  onExpandedEntryChange,
}: {
  section: RepeatSection;
  expandedEntry: number;
  onExpandedEntryChange: (index: number) => void;
}) => {
  const { control } = useFormContext<ResumeData>();
  const { fields, append, remove } = useFieldArray<ResumeData, RepeatSection>({
    control,
    name: section,
  });

  const handleAdd = () => {
    onExpandedEntryChange(fields.length);
    append(structuredClone(blankEntries[section]));
  };

  return (
    <>
      <SectionHeader activeSection={section} onAdd={handleAdd} />
      {section === "experience" ? (
        <ExperienceSection
          fields={fields as FieldArrayWithId<ResumeData, "experience">[]}
          expandedEntry={expandedEntry}
          onExpandedEntryChange={onExpandedEntryChange}
          onRemove={remove}
        />
      ) : (
        <RepeatEntriesSection
          section={section}
          fields={fields}
          expandedEntry={expandedEntry}
          onExpandedEntryChange={onExpandedEntryChange}
          onRemove={remove}
        />
      )}
    </>
  );
};

const ResumeSectionForm = ({
  activeSection,
  expandedEntry,
  onExpandedEntryChange,
}: ResumeSectionFormProps) => {
  if (isRepeatSection(activeSection)) {
    return (
      <RepeatSectionBody
        key={activeSection}
        section={activeSection}
        expandedEntry={expandedEntry}
        onExpandedEntryChange={onExpandedEntryChange}
      />
    );
  }

  return (
    <>
      <SectionHeader activeSection={activeSection} />
      {activeSection === "profile" ? (
        <PersonalInfoSection />
      ) : (
        <SummarySkillsSection section={activeSection} />
      )}
    </>
  );
};

export default ResumeSectionForm;
