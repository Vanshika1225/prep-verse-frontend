import type { FieldArrayWithId } from "react-hook-form";

export interface ResumeProfile {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  website: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface EducationItem {
  school: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate: string;
  details: string;
}

export interface ProjectItem {
  name: string;
  role: string;
  url: string;
  startDate: string;
  endDate: string;
  description: string;
  technologies: string[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  date: string;
  url: string;
}

export interface AchievementItem {
  title: string;
  date: string;
  description: string;
}

export interface LanguageItem {
  name: string;
  proficiency: string;
}

export interface ReferenceItem {
  name: string;
  relationship: string;
  email: string;
  phone: string;
}

export interface CustomSectionItem {
  title: string;
  content: string;
}

export type ResumeTemplate =
  | "modern-pro"
  | "classic"
  | "minimal"
  | "creative"
  | "sidebar"
  | "executive"
  | "modern";

export interface ResumeData {
  _id?: string;
  profile: ResumeProfile;
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: string[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  achievements: AchievementItem[];
  languages: LanguageItem[];
  references: ReferenceItem[];
  customSections: CustomSectionItem[];
  template: ResumeTemplate;
  updatedAt?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

export type SectionKey =
  | "profile"
  | "summary"
  | "experience"
  | "education"
  | "skills"
  | "projects"
  | "certifications"
  | "achievements"
  | "languages"
  | "references"
  | "customSections";

export type RepeatSection = Exclude<
  SectionKey,
  "profile" | "summary" | "skills"
>;
export type RepeatEntry =
  | ExperienceItem
  | EducationItem
  | ProjectItem
  | CertificationItem
  | AchievementItem
  | LanguageItem
  | ReferenceItem
  | CustomSectionItem;

export interface ResumeTextFieldProps {
  value: string;
  onChange: (value: string) => void;
  onBlur?: (() => void) | undefined;
  multiline?: boolean | undefined;
  rows?: number | undefined;
  maxRows?: number | undefined;
  error?: string | undefined;
  type?: "text" | "date" | "url" | undefined;
  min?: string | undefined;
  max?: string | undefined;
  ariaLabel?: string | undefined;
  preserveInputWhitespace?: boolean | undefined;
}

export interface ResumeSectionSidebarType {
  activeSection: SectionKey;
  completedSections: Set<SectionKey>;
  invalidSections: Set<SectionKey>;
  onSelect: (section: SectionKey) => void;
  onAddCustomSection: () => void;
}

export interface ResumeBuilderToolbar {
  template: ResumeTemplate;
  onTemplateChange: (template: ResumeTemplate) => void;
  onDownload: () => void;
  isDownloading: boolean;
}

export interface ResumeSectionFormProps {
  activeSection: SectionKey;
  expandedEntry: number;
  onExpandedEntryChange: (index: number) => void;
}

export interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  error?: string | undefined;
}

export interface ExperienceSectionProps {
  fields: FieldArrayWithId<ResumeData, "experience">[];
  expandedEntry: number;
  onExpandedEntryChange: (index: number) => void;
  onRemove: (index: number) => void;
}

export interface RepeatEntriesSectionProps {
  section: RepeatSection;
  fields: FieldArrayWithId<ResumeData, RepeatSection>[];
  expandedEntry: number;
  onExpandedEntryChange: (index: number) => void;
  onRemove: (index: number) => void;
}
