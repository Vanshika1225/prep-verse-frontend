import { alpha, type Theme } from "@mui/material/styles";

export const flexColumn = { display: "flex", flexDirection: "column" };

const resumeColors = {
  creative: "#147D72",
  creativeDivider: "#C8DDD9",
  blue: "#2563EB",
  sidebarBlue: "#93C5FD",
} as const;

export const resumeBuilderStyles = {
  page: {
    ...flexColumn,
    gap: 2,
    p: 1,
  },
  pageHeader: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 2,
    "@media (max-width:680px)": {
      flexDirection: "column",
    },
  },
  pageTitle: {
    ...flexColumn,
    gap: 0.5,
    pt: 0.5,
  },
  toolbar: {
    alignItems: "center",
    justifyContent: "flex-end",
    flexWrap: "wrap",
    "& > .MuiButton-root": {
      height: 56,
      minHeight: 56,
      boxSizing: "border-box",
    },
    "@media (max-width:680px)": {
      width: "100%",
      justifyContent: "flex-start",
      "& > .MuiButton-root": {
        flex: "1 1 auto",
      },
    },
  },
  templatePicker: {
    minWidth: 185,
    height: 56,
    minHeight: 56,
    justifyContent: "space-between",
    textAlign: "left",
  },
  templateLabel: {
    ...flexColumn,
    alignItems: "flex-start",
    textAlign: "left",
  },
  templateGallery: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: 1.75,
    py: 0.5,
    "@media (max-width:850px)": {
      gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    },
    "@media (max-width:680px)": {
      gridTemplateColumns: "minmax(0, 1fr)",
    },
  },
  templateOption: (theme: Theme, selected: boolean) => ({
    overflow: "hidden",
    borderColor: selected ? theme.palette.primary.main : theme.palette.divider,
    borderWidth: selected ? 2 : 1,
  }),
  templateCardPreview: (theme: Theme, template: string) => ({
    display: "grid",
    height: 158,
    placeItems: "center",
    bgcolor:
      template === "creative"
        ? theme.palette.secondary.main
        : theme.palette.background.default,
    ...(template === "sidebar" && {
      bgcolor: theme.palette.sidebar.main,
    }),
  }),
  templateSamplePage: (theme: Theme, template: string) => ({
    ...flexColumn,
    width: 92,
    height: 132,
    gap: 0.875,
    p: 1,
    bgcolor: theme.palette.background.paper,
    boxShadow: theme.shadows[2],
    ...(template === "sidebar" && {
      p: 0,
    }),
  }),
  templateSampleHeader: (theme: Theme, template: string) => ({
    ...flexColumn,
    alignItems: template === "classic" ? "center" : "flex-start",
    gap: 0.5,
    pb: 0.75,
    borderBottom: template === "creative" ? 0 : 2,
    borderColor:
      template === "classic" || template === "minimal"
        ? theme.palette.text.primary
        : template === "creative"
          ? resumeColors.creative
          : resumeColors.blue,
    ...(template === "creative" && {
      p: 0.75,
      bgcolor: resumeColors.creative,
    }),
    ...(template === "sidebar" && {
      display: "none",
    }),
  }),
  templateSampleHeaderLine: (
    theme: Theme,
    template: string,
    primary = false,
  ) => ({
    display: "block",
    width: primary ? "65%" : "48%",
    height: primary ? 5 : 3,
    borderRadius: 3,
    bgcolor: primary
      ? template === "creative"
        ? resumeColors.creative
        : template === "classic" || template === "minimal"
          ? theme.palette.text.primary
          : resumeColors.blue
      : template === "creative"
        ? resumeColors.creativeDivider
        : theme.palette.divider,
    ...(template === "classic" && {
      bgcolor: theme.palette.text.primary,
    }),
    ...(template === "creative" && {
      bgcolor: theme.palette.common.white,
    }),
  }),
  templateSampleContent: (template: string) => ({
    display: "flex",
    flex: 1,
    gap: template === "sidebar" ? 0 : 0.75,
  }),
  templateSampleAside: (theme: Theme, template: string) => ({
    display:
      template === "sidebar" || template === "executive" ? "flex" : "none",
    width: "32%",
    flexDirection: "column",
    gap: 0.625,
    p: 0.375,
    bgcolor:
      template === "sidebar"
        ? theme.palette.sidebar.main
        : theme.palette.action.hover,
  }),
  templateSampleAsideLine: (theme: Theme, template: string) => ({
    display: "block",
    height: 3,
    borderRadius: 3,
    bgcolor:
      template === "sidebar" ? resumeColors.sidebarBlue : theme.palette.divider,
  }),
  templateSampleMain: {
    ...flexColumn,
    flex: 1,
    gap: 0.75,
    pt: 0.25,
    px: 0.75,
  },
  templateSampleMainLine: (theme: Theme, index: number) => ({
    display: "block",
    width: index % 2 === 0 ? "82%" : "100%",
    height: index % 2 === 0 ? 4 : 3,
    borderRadius: 3,
    bgcolor:
      index % 2 === 0 ? theme.palette.text.disabled : theme.palette.divider,
  }),
  workspace: {
    display: "grid",
    gridTemplateColumns: "190px minmax(320px, 0.95fr) minmax(360px, 1.05fr)",
    alignItems: "start",
    gap: 1.75,
    "@media (max-width:1280px)": {
      gridTemplateColumns: "175px minmax(280px, 1fr) minmax(320px, 1fr)",
      gap: 1.5,
    },
    "@media (max-width:960px)": {
      gridTemplateColumns: "190px minmax(0, 1fr)",
    },
    "@media (max-width:680px)": {
      gridTemplateColumns: "minmax(0, 1fr)",
    },
  },
  sectionsSidebar: {
    p: 1.5,
  },
  panelTitle: (theme: Theme) => ({
    display: "block",
    mb: 1.5,
    ml: 0.5,
    color: theme.palette.text.secondary,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
  }),
  sectionButton: (theme: Theme, active: boolean) => ({
    width: "100%",
    minHeight: 38,
    justifyContent: "space-between",
    px: 1.125,
    py: 0.875,
    textAlign: "left",
    color: active ? theme.palette.primary.main : theme.palette.text.secondary,
    bgcolor: active ? alpha(theme.palette.primary.main, 0.08) : "transparent",
    "& .MuiButton-endIcon": {
      mr: 0,
      ml: "auto",
    },
    "& .MuiButton-startIcon": {
      ml: 0,
    },
  }),
  sectionStatus: (
    theme: Theme,
    complete: boolean,
    invalid: boolean,
    active: boolean,
  ) => ({
    display: "grid",
    width: 13,
    height: 13,
    placeItems: "center",
    border: "1.5px solid",
    borderColor: invalid
      ? theme.palette.error.main
      : complete
        ? theme.palette.success.main
        : active
          ? theme.palette.primary.main
          : theme.palette.divider,
    borderRadius: "50%",
    color: theme.palette.common.white,
    bgcolor: invalid
      ? theme.palette.error.main
      : complete
        ? theme.palette.success.main
        : "transparent",
  }),
  addCustomSection: {
    width: "100%",
    mt: 1.5,
  },
  proTip: (theme: Theme) => ({
    ...flexColumn,
    gap: 1,
    mt: 2.5,
    p: 1.5,
    borderRadius: 2,
    bgcolor: alpha(theme.palette.primary.main, 0.05),
    color: theme.palette.text.secondary,
  }),
  editor: {
    minWidth: 0,
    p: 2.25,
  },
  editorHeading: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 1.5,
  },
  editorTitle: {
    ...flexColumn,
    gap: 0.5,
  },
  addEntryButton: {
    flexShrink: 0,
    whiteSpace: "nowrap",
  },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: 1.75,
    "@media (max-width:680px)": {
      gridTemplateColumns: "minmax(0, 1fr)",
    },
  },
  formFieldWide: {
    gridColumn: "1 / -1",
    "@media (max-width:680px)": {
      gridColumn: "auto",
    },
  },
  multilineField: (theme: Theme) => ({
    "& .MuiOutlinedInput-root": {
      height: "auto",
      minHeight: 96,
      alignItems: "flex-start",
      p: 1.125,
      overflow: "hidden",
      boxSizing: "border-box",
    },
    "& .MuiInputBase-inputMultiline": {
      minHeight: 72,
      maxHeight: 180,
      p: 0,
      overflowY: "auto !important",
      overflowX: "hidden",
      overflowWrap: "anywhere",
      wordBreak: "break-word",
      boxSizing: "border-box",
      resize: "none",
      scrollbarWidth: "thin",
      "&::-webkit-scrollbar": {
        width: "6px",
      },
      "&::-webkit-scrollbar-thumb": {
        backgroundColor: alpha(theme.palette.text.secondary, 0.4),
        borderRadius: "999px",
      },
    },
  }),
  fieldLabel: (theme: Theme) => ({
    display: "block",
    mb: 0.625,
    color: theme.palette.text.secondary,
  }),
  hint: (theme: Theme) => ({
    display: "block",
    mt: 0.75,
    color: theme.palette.text.secondary,
  }),
  entry: {
    p: 1.75,
  },
  entryHeading: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 1.5,
    mb: 1.75,
  },
  entryToggle: {
    display: "flex",
    flex: 1,
    minWidth: 0,
    gap: 1,
    alignItems: "center",
    justifyContent: "space-between",
    cursor: "pointer",
    overflowWrap: "anywhere",
  },
  expandIcon: (expanded: boolean) => ({
    transform: expanded ? "rotate(180deg)" : "none",
    transition: "transform 160ms ease",
  }),
  experienceEntry: {
    p: 0,
    overflow: "hidden",
  },
  experienceEntryHeading: (theme: Theme, expanded: boolean) => ({
    m: 0,
    minHeight: 58,
    p: 1.25,
    cursor: "pointer",
    ...(expanded && {
      borderBottom: `1px solid ${theme.palette.divider}`,
      bgcolor: theme.palette.action.hover,
    }),
  }),
  experienceEntryActions: (theme: Theme) => ({
    display: "flex",
    flexShrink: 0,
    alignItems: "center",
    gap: 0.5,
    color: theme.palette.text.secondary,
    "& svg": {
      transition: "transform 160ms ease",
    },
  }),
  experienceForm: {
    p: 1.75,
  },
  requiredLabel: {
    "&::after": {
      content: '" *"',
      color: "error.main",
    },
  },
  currentlyWorking: {
    mt: 0.5,
    ml: -0.375,
  },
  experienceDescription: {
    mt: 1.75,
  },
  richTextEditor: (theme: Theme, error: boolean) => ({
    overflow: "hidden",
    border: "1px solid",
    borderColor: error ? theme.palette.error.main : theme.palette.divider,
    borderRadius: 1,
    "&:focus-within": {
      borderColor: error
        ? theme.palette.error.main
        : theme.palette.primary.main,
      boxShadow: `0 0 0 1px ${error ? theme.palette.error.main : theme.palette.primary.main}`,
    },
    "& [contenteditable='true']": {
      minHeight: 132,
      maxHeight: 220,
      p: 1.25,
      overflowY: "auto",
      overflowX: "hidden",
      outline: 0,
      boxSizing: "border-box",
      overflowWrap: "anywhere",
      wordBreak: "break-word",
      whiteSpace: "normal",
      scrollbarWidth: "thin",
      "&::-webkit-scrollbar": {
        width: "6px",
      },
      "&::-webkit-scrollbar-thumb": {
        backgroundColor: alpha(theme.palette.text.secondary, 0.4),
        borderRadius: "999px",
      },
      ...theme.typography["body-medium"],
    },
    "& [contenteditable='true'] p": {
      m: 0,
      mb: 0.75,
    },
    "& [contenteditable='true'] p.is-empty::before": {
      float: "left",
      height: 0,
      color: theme.palette.text.disabled,
      content: "attr(data-placeholder)",
      pointerEvents: "none",
    },
    "& [contenteditable='true'] ul, & [contenteditable='true'] ol": {
      my: 0.5,
      pl: 2.75,
    },
  }),
  richTextToolbar: (theme: Theme) => ({
    display: "flex",
    alignItems: "center",
    minHeight: 38,
    p: 0.375,
    borderBottom: "1px solid",
    borderColor: theme.palette.divider,
    bgcolor: theme.palette.action.hover,
    "& .MuiIconButton-root": {
      color: theme.palette.text.secondary,
    },
    "& .MuiIconButton-root[aria-pressed='true']": {
      color: theme.palette.primary.main,
      bgcolor: alpha(theme.palette.primary.main, 0.08),
    },
  }),
  skillsList: (theme: Theme) => ({
    display: "flex",
    flexWrap: "wrap",
    gap: 1,
    mt: 2,
    maxHeight: 160,
    overflowY: "auto",
    pr: 0.5,
    scrollbarWidth: "thin",
    "&::-webkit-scrollbar": {
      width: "6px",
    },
    "&::-webkit-scrollbar-thumb": {
      backgroundColor: alpha(theme.palette.text.secondary, 0.4),
      borderRadius: "999px",
    },
  }),
  validationError: {
    px: 1.5,
    pb: 1,
    color: "error.main",
  },
  saveRow: {
    display: "flex",
    justifyContent: "flex-end",
    gap: 1,
    mt: 2.5,
  },
  previewPanel: {
    minWidth: 0,
    "@media (max-width:960px)": {
      gridColumn: "1 / -1",
    },
    "@media (max-width:680px)": {
      gridColumn: "auto",
    },
  },
  previewToolbar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    px: 0.75,
    pb: 1.25,
  },
  previewRoot: (theme: Theme, template: string) => ({
    width: "100%",
    height: "100vh",
    minHeight: 0,
    overflowY: "auto",
    p: 4,
    bgcolor: theme.palette.background.paper,
    color: theme.palette.text.primary,
    ...(template === "classic" && {
      color: theme.palette.text.primary,
      fontFamily: "Georgia, 'Times New Roman', serif",
      "& *": {
        fontFamily: "Georgia, 'Times New Roman', serif",
      },
    }),
    ...(template === "minimal" && {
      p: 3.75,
      "& .MuiBox-root[data-resume-header]": {
        borderBottomWidth: 1,
        borderColor: theme.palette.text.secondary,
      },
    }),
    ...(template === "sidebar" && {
      p: 0,
      "& .MuiBox-root[data-resume-sidebar]": {
        bgcolor: theme.palette.sidebar.main,
        color: theme.palette.common.white,
      },
      "& [data-resume-sidebar] .MuiTypography-root:not([data-resume-section-title])":
        {
          color: `${theme.palette.common.white} !important`,
        },
      "& [data-resume-sidebar] [data-resume-section-title]": {
        borderColor: theme.palette.action.disabledBackground,
        color: `${resumeColors.sidebarBlue} !important`,
      },
      "& [data-resume-sidebar] [data-resume-body]": {
        color: theme.palette.common.white,
      },
    }),
    ...(template === "creative" && {
      "& .MuiBox-root[data-resume-header]": {
        p: 2,
        border: 0,
        borderRadius: 1,
        bgcolor: resumeColors.creative,
        color: theme.palette.common.white,
      },
      "& .MuiBox-root[data-resume-header] .MuiTypography-root": {
        color: theme.palette.common.white,
      },
    }),
    ...(template === "executive" && {
      "& .MuiBox-root[data-resume-header]": {
        borderColor: theme.palette.primary.dark,
      },
    }),
    "@media (max-width:1280px)": {
      p: template === "sidebar" ? 0 : 3,
    },
    "@media (max-width:680px)": {
      height: "calc(100vh - 160px)",
      p: template === "sidebar" ? 0 : 2.25,
    },
    "@media print": {
      position: "absolute",
      inset: "0 auto auto 0",
      width: "100%",
      maxWidth: "none",
      minHeight: 0,
      m: 0,
      p: 0,
      border: 0,
      boxShadow: "none",
    },
  }),
  previewHeader: (theme: Theme, template: string) => ({
    ...flexColumn,
    alignItems: template === "classic" ? "center" : "flex-start",
    gap: 0.375,
    pb: 1.75,
    borderBottom: "2px solid",
    borderColor:
      template === "executive"
        ? resumeColors.blue
        : template === "classic"
          ? theme.palette.text.primary
          : template === "minimal"
            ? theme.palette.text.primary
            : template === "creative"
              ? resumeColors.creativeDivider
              : resumeColors.blue,
    ...(template === "classic" && {
      textAlign: "center",
    }),
    ...(template === "creative" && {
      borderBottom: 0,
    }),
    ...(template === "minimal" && {
      borderBottomWidth: 1,
    }),
  }),
  previewRole: (theme: Theme, template: string) => ({
    color:
      template === "creative"
        ? theme.palette.common.white
        : template === "sidebar"
          ? resumeColors.sidebarBlue
          : template === "classic" || template === "minimal"
            ? theme.palette.text.primary
            : resumeColors.blue,
  }),
  previewContact: (theme: Theme, template: string) => ({
    display: "block",
    mt: 0.875,
    color:
      template === "creative"
        ? theme.palette.common.white
        : theme.palette.text.secondary,
    overflowWrap: "anywhere",
  }),
  previewSection: (template: string) => ({
    mt: template === "sidebar" ? 1.875 : 2.25,
    ...flexColumn,
  }),
  previewItem: {
    breakInside: "avoid",
    pageBreakInside: "avoid",
    "@media print": {
      breakInside: "avoid",
    },
  },
  previewItemHeading: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    columnGap: 1.5,
    rowGap: 0.25,
    flexWrap: "wrap",
  },
  previewItemDate: {
    flexShrink: 0,
    whiteSpace: "nowrap",
    textAlign: "right",
  },
  previewName: {
    textTransform: "uppercase",
  },
  previewSectionTitle: (theme: Theme, template: string) => ({
    display: "block",
    width: "100%",
    boxSizing: "border-box",
    mb: 1.5,
    pb: 0.75,
    borderBottom: "1px solid",
    borderColor:
      template === "creative"
        ? resumeColors.creativeDivider
        : template === "classic" || template === "minimal"
          ? theme.palette.text.primary
          : template === "sidebar"
            ? theme.palette.action.disabledBackground
            : resumeColors.blue,
    color:
      template === "creative"
        ? resumeColors.creative
        : template === "classic" || template === "minimal"
          ? theme.palette.text.primary
          : resumeColors.blue,
    textTransform: "uppercase",
    breakAfter: "avoid",
    pageBreakAfter: "avoid",
  }),
  previewBody: (theme: Theme) => ({
    typography: "caption",
    lineHeight: 1.55,
    overflowWrap: "anywhere",
    color: theme.palette.text.primary,
  }),
  previewRichDescription: {
    "& p, & div": {
      m: 0,
      mb: 0.5,
    },
    "& ul, & ol": {
      my: 0.5,
      pl: 2.75,
    },
  },
  sidebarLayout: {
    display: "grid",
    minHeight: 740,
    gridTemplateColumns: "34% minmax(0, 1fr)",
    "@media (max-width:680px)": {
      gridTemplateColumns: "minmax(0, 1fr)",
    },
  },
  sidebarIdentity: (theme: Theme) => ({
    ...flexColumn,
    alignItems: "flex-start",
    gap: 0.375,
    pb: 1.75,
    borderBottom: "1px solid",
    borderColor: theme.palette.action.disabledBackground,
    overflowWrap: "anywhere",
    color: theme.palette.common.white,
  }),
  sidebarAside: {
    py: 3,
    px: 2,
    "@media (max-width:680px)": {
      p: 2.5,
    },
  },
  sidebarMain: {
    py: 3.75,
    px: 2.75,
  },
  sidebarSectionTitle: (theme: Theme) => ({
    borderColor: theme.palette.action.disabledBackground,
    color: `${resumeColors.sidebarBlue} !important`,
  }),
  sidebarSectionContent: {
    color: resumeColors.sidebarBlue,
  },
  sidebarContact: (theme: Theme) => ({
    display: "block",
    mt: 1.5,
    color: theme.palette.common.white,
    overflowWrap: "anywhere",
  }),
  executiveLayout: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1.65fr) minmax(115px, 1fr)",
    gap: 2.25,
    "@media (max-width:680px)": {
      gridTemplateColumns: "minmax(0, 1fr)",
    },
  },
  executiveAside: (theme: Theme) => ({
    mt: 2.25,
    pl: 1.75,
    borderLeft: "1px solid",
    borderColor: theme.palette.divider,
    "& > [data-resume-section]": {
      mt: 0,
      mb: 1.75,
    },
    "@media (max-width:680px)": {
      mt: 0,
      pt: 1.75,
      pl: 0,
      borderTop: "1px solid",
      borderLeft: 0,
    },
  }),
  loading: {
    display: "grid",
    minHeight: "60vh",
    placeItems: "center",
  },
} as const;

export const resumePrintStyles = (theme: Theme) => ({
  "@media print": {
    "@page": {
      size: "A4",
      margin: "14mm",
    },
    "body *": {
      visibility: "hidden !important",
    },
    "#resume-preview, #resume-preview *": {
      visibility: "visible !important",
    },
    "#resume-preview": {
      position: "absolute !important",
      inset: "0 auto auto 0 !important",
      width: "100% !important",
      maxWidth: "none !important",
      height: "auto !important",
      minHeight: "0 !important",
      maxHeight: "none !important",
      overflow: "visible !important",
      margin: "0 !important",
      padding: "0 !important",
      border: "0 !important",
      borderRadius: "0 !important",
      boxShadow: "none !important",
      bgcolor: theme.palette.common.white,
    },
  },
});

export const resumeBuilderToolbarOtherStyle = {
  display: "flex",
  minHeight: 60,
  alignItems: "center",
  justifyContent: "space-between",
  gap: 1,
  p: 1.25,
};
