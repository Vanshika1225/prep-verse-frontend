import type {
  ExperienceItem,
  RepeatEntry,
  RepeatSection,
  ResumeData,
  ResumeTemplate,
  SectionKey,
} from "../types";

import { shiftCalendarYear, toDateInputValue } from "@/utils/CommonMethods";

export const emptyResume: ResumeData = {
  profile: {
    name: "",
    title: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    website: "",
  },
  summary: "",
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  achievements: [],
  languages: [],
  references: [],
  customSections: [],
  template: "modern-pro",
};

export const sections: { key: SectionKey; label: string }[] = [
  { key: "profile", label: "Personal information" },
  { key: "summary", label: "Professional summary" },
  { key: "experience", label: "Work experience" },
  { key: "education", label: "Education" },
  { key: "skills", label: "Skills" },
  { key: "projects", label: "Projects" },
  { key: "certifications", label: "Certifications" },
  { key: "achievements", label: "Achievements" },
  { key: "languages", label: "Languages" },
  { key: "references", label: "References" },
  { key: "customSections", label: "Custom sections" },
];

export const resumeTemplates: {
  id: Exclude<ResumeTemplate, "modern">;
  name: string;
  description: string;
}[] = [
  {
    id: "modern-pro",
    name: "Modern Pro",
    description: "Clean single-column layout",
  },
  {
    id: "classic",
    name: "Classic",
    description: "Traditional centered layout",
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Compact monochrome layout",
  },
  {
    id: "creative",
    name: "Creative",
    description: "Bold color-block layout",
  },
  {
    id: "sidebar",
    name: "Sidebar",
    description: "Two columns with a colored profile panel",
  },
  {
    id: "executive",
    name: "Executive",
    description: "Polished two-column professional layout",
  },
];

export const fieldLabels: Record<string, string> = {
  name: "Full name",
  title: "Professional title",
  email: "Email",
  phone: "Phone",
  location: "Location",
  linkedin: "LinkedIn URL",
  github: "GitHub URL",
  website: "Portfolio URL",
  role: "Job title",
  company: "Company",
  school: "School or university",
  degree: "Degree",
  field: "Field of study",
  startDate: "Start date",
  endDate: "End date",
  date: "Date",
  issuer: "Issuing organization",
  relationship: "Relationship",
  proficiency: "Proficiency",
  url: "URL",
  technologies: "Technologies",
  description: "Description",
  details: "Additional details",
  content: "Content",
};

export const blankEntries: Record<RepeatSection, RepeatEntry> = {
  experience: {
    role: "",
    company: "",
    location: "",
    startDate: "",
    endDate: "",
    description: "",
  },
  education: {
    school: "",
    degree: "",
    field: "",
    location: "",
    startDate: "",
    endDate: "",
    details: "",
  },
  projects: {
    name: "",
    role: "",
    url: "",
    startDate: "",
    endDate: "",
    description: "",
    technologies: [],
  },
  certifications: { name: "", issuer: "", date: "", url: "" },
  achievements: { title: "", date: "", description: "" },
  languages: { name: "", proficiency: "" },
  references: { name: "", relationship: "", email: "", phone: "" },
  customSections: { title: "", content: "" },
};

export const entryFields: Record<RepeatSection, string[]> = {
  experience: ["role", "company", "location", "startDate", "endDate", "description"],
  education: ["school", "degree", "field", "location", "startDate", "endDate", "details"],
  projects: ["name", "role", "url", "startDate", "endDate", "technologies", "description"],
  certifications: ["name", "issuer", "date", "url"],
  achievements: ["title", "date", "description"],
  languages: ["name", "proficiency"],
  references: ["name", "relationship", "email", "phone"],
  customSections: ["title", "content"],
};

export const isRepeatSection = (section: SectionKey): section is RepeatSection =>
  !["profile", "summary", "skills"].includes(section);

export const sectionFieldLabels: Partial<
  Record<RepeatSection, Record<string, string>>
> = {
  certifications: { name: "Certification name" },
  projects: { name: "Project name" },
  languages: { name: "Language" },
  references: { name: "Full name" },
  achievements: { title: "Achievement" },
  customSections: { title: "Section title" },
};

export const getFieldLabel = (section: RepeatSection, field: string) =>
  sectionFieldLabels[section]?.[field] ?? fieldLabels[field] ?? field;

export const getInitialResume = (
  data: Partial<ResumeData> | null | undefined,
): ResumeData => {
  const loadedResume = readResume(data);
  if (!data?.experience?.length) {
    loadedResume.experience = [
      structuredClone(blankEntries.experience) as ExperienceItem,
    ];
  }
  return loadedResume;
};

export const descriptionText = (value: string) =>
  new DOMParser().parseFromString(value, "text/html").body.textContent?.trim() ??
  "";

export const hasEntryValues = (entry: RepeatEntry) =>
  Object.entries(entry).some(([field, value]) => {
    if (field === "description" && typeof value === "string") {
      return descriptionText(value).length > 0;
    }
    return Array.isArray(value) ? value.length > 0 : Boolean(value.trim());
  });

export const sectionHasContent = (resume: ResumeData, section: SectionKey) => {
  if (section === "profile") {
    return Object.values(resume.profile).some(Boolean);
  }
  if (section === "summary") {
    return Boolean(resume.summary.trim());
  }
  if (section === "skills") {
    return resume.skills.length > 0;
  }
  return (resume[section] as RepeatEntry[]).some(hasEntryValues);
};

export const isValidResumeUrl = (value: string) => {
  const candidate = value.trim();
  if (!candidate || /\s/.test(candidate)) {
    return false;
  }

  try {
    const hostAndPath = candidate.startsWith("//")
      ? candidate.slice(2)
      : candidate;
    const url = new URL(
      /^https?:\/\//i.test(candidate) ? candidate : `https://${hostAndPath}`,
    );
    if (
      !["http:", "https:"].includes(url.protocol) ||
      url.username ||
      url.password
    ) {
      return false;
    }

    const hostname = url.hostname.replace(/\.$/, "");
    const parts = hostname.split(".");
    const isIpv4 =
      parts.length === 4 &&
      parts.every((part) => /^\d{1,3}$/.test(part) && Number(part) <= 255);
    if (isIpv4) {
      return true;
    }

    const tld = parts[parts.length - 1] ?? "";
    return (
      parts.length >= 2 &&
      parts.every(
        (label) =>
          label.length <= 63 &&
          /^[a-z\d](?:[a-z\d-]*[a-z\d])?$/i.test(label),
      ) &&
      tld.length >= 2 &&
      /[a-z]/i.test(tld)
    );
  } catch {
    return false;
  }
};

const isValidEmail = (value: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const isValidText = (value: string) =>
  /^[\p{L}\p{M}][\p{L}\p{M}\s.,'’&()+/#-]*$/u.test(value.trim());

const isValidPhone = (value: string) => {
  const digits = value.replace(/\D/g, "").length;
  return /^[+\d][\d\s().-]*$/.test(value) && digits >= 7 && digits <= 15;
};

const normalizeTitle = (value: string) =>
  value.trim().replace(/\s+/g, " ").toLowerCase();

const builtInSectionTitles = new Set(
  sections
    .filter((section) => section.key !== "customSections")
    .map((section) => normalizeTitle(section.label)),
);

const requiredMessages: Partial<
  Record<SectionKey, Record<string, string>>
> = {
  profile: { name: "Full name is required." },
  experience: {
    role: "Job title is required.",
    company: "Company is required.",
    startDate: "Start date is required.",
    description: "Add at least one job description or achievement.",
  },
  education: {
    school: "School or university is required.",
    degree: "Degree is required.",
  },
  projects: { name: "Project name is required." },
  certifications: { name: "Certification name is required." },
  achievements: { title: "Achievement is required." },
  languages: { name: "Language is required." },
  references: { name: "Full name is required." },
  customSections: {
    title: "Section title is required.",
    content: "Section content is required.",
  },
};

const textValidatedFields: Partial<Record<SectionKey, string[]>> = {
  profile: ["name", "title", "location"],
  experience: ["role", "company", "location"],
  education: ["school", "degree", "field", "location"],
  projects: ["name", "role"],
  certifications: ["name", "issuer"],
  achievements: ["title"],
  languages: ["name", "proficiency"],
  references: ["name", "relationship"],
  customSections: ["title"],
};

const emailValidatedFields: Partial<Record<SectionKey, string[]>> = {
  profile: ["email"],
  references: ["email"],
};

const phoneValidatedFields: Partial<Record<SectionKey, string[]>> = {
  profile: ["phone"],
  references: ["phone"],
};

const urlValidatedFields: Partial<Record<SectionKey, string[]>> = {
  profile: ["linkedin", "github", "website"],
  projects: ["url"],
  certifications: ["url"],
};

export const validateResumeField = (
  section: SectionKey,
  field: string,
  rawValue: unknown,
  resume: ResumeData,
  index?: number,
): string | true => {
  if (section === "summary" || section === "skills") {
    return true;
  }

  const value = typeof rawValue === "string" ? rawValue : "";
  const trimmed = value.trim();

  if (section === "profile") {
    if (
      field === "name" &&
      Object.values(resume.profile).some(Boolean) &&
      !trimmed
    ) {
      return requiredMessages.profile?.["name"] ?? true;
    }
  } else if (index !== undefined) {
    const entry = resume[section][index];
    if (!entry || !hasEntryValues(entry)) {
      return true;
    }

    const requiredMessage = requiredMessages[section]?.[field];
    const isMissing =
      field === "description" ? !descriptionText(value) : !trimmed;
    if (requiredMessage && isMissing) {
      return requiredMessage;
    }

    if (field === "startDate" && value && Number.isNaN(Date.parse(value))) {
      return "Enter a valid start date.";
    }

    if (field === "endDate" && value && value !== "Present") {
      const end = Date.parse(value);
      if (Number.isNaN(end)) {
        return "Enter a valid end date.";
      }
      const startDate = "startDate" in entry ? entry.startDate : "";
      const start = Date.parse(startDate);
      if (!Number.isNaN(start)) {
        if (end < start) {
          return "End date must be after start date.";
        }
        if (
          section === "education" &&
          toDateInputValue(value) <
            shiftCalendarYear(toDateInputValue(startDate), 1)
        ) {
          return "End date must be at least one year after start date.";
        }
      }
    }

    if (section === "customSections" && field === "title" && trimmed) {
      if (!isValidText(value)) {
        return "Use letters, spaces, and common punctuation only.";
      }
      const normalized = normalizeTitle(value);
      const duplicateCount = resume.customSections.filter(
        (item) => normalizeTitle(item.title) === normalized,
      ).length;
      if (builtInSectionTitles.has(normalized) || duplicateCount > 1) {
        return "Section title must be unique.";
      }
      return true;
    }
  }

  if (textValidatedFields[section]?.includes(field) && trimmed && !isValidText(value)) {
    return "Use letters, spaces, and common punctuation only.";
  }
  if (emailValidatedFields[section]?.includes(field) && trimmed && !isValidEmail(trimmed)) {
    return "Enter a valid email address.";
  }
  if (phoneValidatedFields[section]?.includes(field) && trimmed && !isValidPhone(trimmed)) {
    return "Enter a valid phone number.";
  }
  if (urlValidatedFields[section]?.includes(field) && trimmed && !isValidResumeUrl(trimmed)) {
    return "Enter a valid URL.";
  }

  return true;
};

export const isSectionInvalid = (resume: ResumeData, section: SectionKey) => {
  if (section === "summary" || section === "skills") {
    return false;
  }
  if (section === "profile") {
    return Object.entries(resume.profile).some(
      ([field, value]) =>
        validateResumeField("profile", field, value, resume) !== true,
    );
  }
  return resume[section].some((entry, index) =>
    entryFields[section].some(
      (field) =>
        validateResumeField(
          section,
          field,
          entry[field as keyof RepeatEntry],
          resume,
          index,
        ) !== true,
    ),
  );
};

export const hasFormErrors = (value: unknown): boolean => {
  if (!value || typeof value !== "object") {
    return false;
  }
  if ("message" in value && typeof value.message === "string" && value.message) {
    return true;
  }
  return Object.values(value).some(hasFormErrors);
};

export const getFirstInvalidEntryIndex = (
  resume: ResumeData,
  section: RepeatSection,
) =>
  resume[section].findIndex((entry, index) =>
    entryFields[section].some(
      (field) =>
        validateResumeField(
          section,
          field,
          entry[field as keyof RepeatEntry],
          resume,
          index,
        ) !== true,
    ),
  );

export const readResume = (
  data: Partial<ResumeData> | null | undefined,
): ResumeData => ({
  ...emptyResume,
  ...data,
  profile: { ...emptyResume.profile, ...data?.profile },
  template:
    data?.template === "modern"
      ? "modern-pro"
      : (data?.template ?? "modern-pro"),
  experience: data?.experience ?? [],
  education: data?.education ?? [],
  skills: data?.skills ?? [],
  projects: data?.projects ?? [],
  certifications: data?.certifications ?? [],
  achievements: data?.achievements ?? [],
  languages: data?.languages ?? [],
  references: data?.references ?? [],
  customSections: data?.customSections ?? [],
});

