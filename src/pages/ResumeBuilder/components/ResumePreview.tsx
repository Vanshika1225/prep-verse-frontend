import { Box, Paper, Stack, Typography } from "@mui/material";
import type { ReactNode } from "react";

import { resumeBuilderStyles } from "../style";
import type { ResumeData } from "../types";
import { sections } from "../utils/resumeData";
import { sanitizeRichText, toEditorHtml } from "../utils/richText";

import { formatResumeDate } from "@/utils/CommonMethods";

const ResumePreview = ({ resume }: { resume: ResumeData }) => {
  const renderSection = (title: string, content: ReactNode, key = title) => {
    if (!content) return null;
    return (
      <Box
        key={key}
        data-resume-section
        sx={resumeBuilderStyles.previewSection(resume.template)}
      >
        <Typography
          data-resume-section-title
          sx={(theme) =>
            resumeBuilderStyles.previewSectionTitle(theme, resume.template)
          }
          variant="body-bold"
        >
          {title}
        </Typography>
        <Box
          data-resume-body
          sx={(theme) => resumeBuilderStyles.previewBody(theme)}
        >
          {content}
        </Box>
      </Box>
    );
  };

  const experienceItems = resume.experience.filter(
    (item) => item.role || item.company,
  );
  const educationItems = resume.education.filter(
    (item) => item.school || item.degree,
  );
  const projectItems = resume.projects.filter((item) => item.name);
  const certificationItems = resume.certifications.filter((item) => item.name);
  const achievementItems = resume.achievements.filter((item) => item.title);
  const languageItems = resume.languages.filter((item) => item.name);
  const referenceItems = resume.references.filter((item) => item.name);

  const summaryPreview = renderSection(
    "Summary",
    resume.summary && (
      <Typography component="p" variant="body-medium">
        {resume.summary}
      </Typography>
    ),
  );

  const experiencePreview = renderSection(
    "Work experience",
    experienceItems.length > 0 && (
      <Stack spacing={1.5}>
        {experienceItems.map((item, index) => (
          <Box
            key={`preview-experience-${index}`}
            data-resume-item
            sx={resumeBuilderStyles.previewItem}
          >
            <Box sx={resumeBuilderStyles.previewItemHeading}>
              <Typography variant="body-bold">
                {[item.role, item.company].filter(Boolean).join(" · ")}
              </Typography>
              <Typography
                variant="body-medium"
                sx={resumeBuilderStyles.previewItemDate}
              >
                {[item.startDate, item.endDate]
                  .filter(Boolean)
                  .map(formatResumeDate)
                  .join(" – ")}
              </Typography>
            </Box>
            <Typography
              component="div"
              variant="body-medium"
              color="text.secondary"
            >
              {item.location}
            </Typography>
            {item.description && (
              <Box
                sx={resumeBuilderStyles.previewRichDescription}
                dangerouslySetInnerHTML={{
                  __html: sanitizeRichText(toEditorHtml(item.description)),
                }}
              />
            )}
          </Box>
        ))}
      </Stack>
    ),
  );

  const educationPreview = renderSection(
    "Education",
    educationItems.length > 0 && (
      <Stack spacing={1}>
        {educationItems.map((item, index) => (
          <Box
            key={`preview-education-${index}`}
            data-resume-item
            sx={resumeBuilderStyles.previewItem}
          >
            <Box sx={resumeBuilderStyles.previewItemHeading}>
              <Typography variant="body-bold">{item.school}</Typography>
              <Typography
                variant="body-medium"
                sx={resumeBuilderStyles.previewItemDate}
              >
                {[item.startDate, item.endDate]
                  .filter(Boolean)
                  .map(formatResumeDate)
                  .join(" – ")}
              </Typography>
            </Box>
            <Typography component="div" variant="body-medium">
              {[item.degree, item.field].filter(Boolean).join(", ")}
            </Typography>
            {item.details && (
              <Typography component="div" variant="body-medium">
                {item.details}
              </Typography>
            )}
          </Box>
        ))}
      </Stack>
    ),
  );

  const skillsPreview = renderSection(
    "Skills",
    resume.skills.length > 0 && (
      <Typography variant="body-medium">{resume.skills.join(" · ")}</Typography>
    ),
  );

  const projectsPreview = renderSection(
    "Projects",
    projectItems.length > 0 && (
      <Stack spacing={1.5}>
        {projectItems.map((item, index) => (
          <Box
            key={`preview-project-${index}`}
            data-resume-item
            sx={resumeBuilderStyles.previewItem}
          >
            <Box sx={resumeBuilderStyles.previewItemHeading}>
              <Typography variant="body-bold">{item.name}</Typography>
              <Typography
                variant="body-medium"
                sx={resumeBuilderStyles.previewItemDate}
              >
                {item.role}
              </Typography>
            </Box>
            {item.url && (
              <Typography component="div" variant="body-medium">
                {item.url}
              </Typography>
            )}
            {item.description && (
              <Typography component="div" variant="body-medium">
                {item.description}
              </Typography>
            )}
            {item.technologies.length > 0 && (
              <Typography
                component="div"
                variant="body-medium"
                color="text.secondary"
              >
                {item.technologies.join(" · ")}
              </Typography>
            )}
          </Box>
        ))}
      </Stack>
    ),
  );

  const certificationsPreview = renderSection(
    "Certifications",
    certificationItems.length > 0 && (
      <Stack spacing={0.5}>
        {certificationItems.map((item, index) => {
          const meta = [item.issuer, item.date && formatResumeDate(item.date)]
            .filter(Boolean)
            .join(" · ");
          return (
            <Typography
              key={`preview-certification-${index}`}
              component="div"
              variant="body-medium"
            >
              <Typography component="span" variant="body-bold">
                {item.name}
              </Typography>
              {meta && ` — ${meta}`}
            </Typography>
          );
        })}
      </Stack>
    ),
  );

  const achievementsPreview = renderSection(
    "Achievements",
    achievementItems.length > 0 && (
      <Stack spacing={0.5}>
        {achievementItems.map((item, index) => (
          <Box
            key={`preview-achievement-${index}`}
            data-resume-item
            sx={resumeBuilderStyles.previewItem}
          >
            <Typography variant="body-bold">{item.title}</Typography>
            {item.description && (
              <Typography component="div" variant="body-medium">
                {item.description}
              </Typography>
            )}
          </Box>
        ))}
      </Stack>
    ),
  );

  const languagesPreview = renderSection(
    "Languages",
    languageItems.length > 0 && (
      <Typography variant="body-medium">
        {languageItems
          .map((item) =>
            [item.name, item.proficiency].filter(Boolean).join(" — "),
          )
          .join(" · ")}
      </Typography>
    ),
  );

  const referencesPreview = renderSection(
    "References",
    referenceItems.length > 0 && (
      <Stack spacing={0.5}>
        {referenceItems.map((item, index) => (
          <Typography
            key={`preview-reference-${index}`}
            component="div"
            variant="body-medium"
          >
            {[item.name, item.relationship, item.email, item.phone]
              .filter(Boolean)
              .join(" · ")}
          </Typography>
        ))}
      </Stack>
    ),
  );

  const seenSectionTitles = new Set(
    sections
      .filter((section) => section.key !== "customSections")
      .map((section) =>
        section.label.trim().replace(/\s+/g, " ").toLowerCase(),
      ),
  );
  
  const customSectionsPreview = resume.customSections.flatMap((item, index) => {
    const title = (item.title || "Additional information")
      .trim()
      .replace(/\s+/g, " ")
      .toLowerCase();
    if (!item.title && !item.content) return [];
    if (title && seenSectionTitles.has(title)) return [];
    seenSectionTitles.add(title);

    return [
      renderSection(
        item.title || "Additional information",
        <Typography
          key={`custom-${index}`}
          component="div"
          variant="body-medium"
        >
          {item.content}
        </Typography>,
        `custom-section-${index}`,
      ),
    ];
  });

  const contactDetails = [
    resume.profile.email,
    resume.profile.phone,
    resume.profile.location,
    resume.profile.linkedin,
    resume.profile.github,
    resume.profile.website,
  ].filter(Boolean);
  const regularSections = [
    summaryPreview,
    experiencePreview,
    educationPreview,
    skillsPreview,
    projectsPreview,
    certificationsPreview,
    achievementsPreview,
    languagesPreview,
    referencesPreview,
    ...customSectionsPreview,
  ];
  const sidebarSections = [
    educationPreview,
    skillsPreview,
    certificationsPreview,
    languagesPreview,
  ];
  const mainSections = [
    summaryPreview,
    experiencePreview,
    projectsPreview,
    achievementsPreview,
    referencesPreview,
    ...customSectionsPreview,
  ];
  const executiveSections = [
    summaryPreview,
    experiencePreview,
    projectsPreview,
    achievementsPreview,
    ...customSectionsPreview,
  ];
  const sidebarTemplate = resume.template === "sidebar";
  const executiveTemplate = resume.template === "executive";

  return (
    <Box sx={resumeBuilderStyles.previewPanel}>
      <Box sx={resumeBuilderStyles.previewToolbar}>
        <Typography variant="body-bold">Live Preview</Typography>
        <Typography variant="body-medium" color="text.secondary">
          Updates as you edit
        </Typography>
      </Box>
      <Paper
        id="resume-preview"
        sx={(theme) => resumeBuilderStyles.previewRoot(theme, resume.template)}
        variant="outlined"
      >
        {sidebarTemplate ? (
          <Box sx={resumeBuilderStyles.sidebarLayout}>
            <Box data-resume-sidebar sx={resumeBuilderStyles.sidebarAside}>
              <Box sx={(theme) => resumeBuilderStyles.sidebarIdentity(theme)}>
                <Typography
                  variant="h6-bold"
                  color="inherit"
                  sx={resumeBuilderStyles.previewName}
                >
                  {resume.profile.name || "Your name"}
                </Typography>
                <Typography
                  variant="body-secondary-medium"
                  color="inherit"
                  sx={(theme) =>
                    resumeBuilderStyles.previewRole(theme, resume.template)
                  }
                >
                  {resume.profile.title || "Professional title"}
                </Typography>
                <Stack sx={resumeBuilderStyles.sidebarContact} spacing={0.5}>
                  {contactDetails.map((detail) => (
                    <Typography
                      key={detail}
                      variant="body-medium"
                      color="inherit"
                    >
                      {detail}
                    </Typography>
                  ))}
                </Stack>
              </Box>
              {sidebarSections}
            </Box>
            <Box sx={resumeBuilderStyles.sidebarMain}>{mainSections}</Box>
          </Box>
        ) : (
          <>
            <Box
              data-resume-header
              sx={(theme) =>
                resumeBuilderStyles.previewHeader(theme, resume.template)
              }
            >
              <Typography
                variant="h5-bold"
                sx={resumeBuilderStyles.previewName}
              >
                {resume.profile.name || "Your name"}
              </Typography>
              <Typography
                variant="body-bold"
                sx={(theme) =>
                  resumeBuilderStyles.previewRole(theme, resume.template)
                }
              >
                {resume.profile.title || "Professional title"}
              </Typography>
              <Typography
                variant="body-medium"
                sx={(theme) =>
                  resumeBuilderStyles.previewContact(theme, resume.template)
                }
              >
                {contactDetails.join("  •  ")}
              </Typography>
            </Box>
            {executiveTemplate ? (
              <Box sx={resumeBuilderStyles.executiveLayout}>
                <Box>{executiveSections}</Box>
                <Box sx={(theme) => resumeBuilderStyles.executiveAside(theme)}>
                  {[
                    educationPreview,
                    skillsPreview,
                    certificationsPreview,
                    languagesPreview,
                    referencesPreview,
                  ]}
                </Box>
              </Box>
            ) : (
              <Box>{regularSections}</Box>
            )}
          </>
        )}
      </Paper>
    </Box>
  );
};

export default ResumePreview;
