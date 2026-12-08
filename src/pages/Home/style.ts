import { alpha, type Theme } from "@mui/material/styles";

export const flexColumn = { display: "flex", flexDirection: "column" };

export const flexSpacebetween = {
  display: "flex",
  justifyContent: "space-between",
};

export const pageWrapper = (theme: Theme) => ({
  width: "100%",
  minHeight: "100vh",
  bgcolor: theme.palette.white.main,
  color: theme.palette.appText.main,
  overflowX: "hidden",
});

export const brandRow = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 1.25,
  cursor: "pointer",
};

export const brandIconBox = (theme: Theme) => ({
  width: 34,
  height: 34,
  borderRadius: "9px",
  bgcolor: theme.palette.primary.main,
  color: theme.palette.white.main,
  display: "grid",
  placeItems: "center",
  flexShrink: 0,
});

export const navLinksRow = {
  display: { xs: "none", md: "flex" },
  alignItems: "center",
  gap: 1,
};

export const navLinkBtn = (theme: Theme) => ({
  color: theme.palette.appText.main,
  textTransform: "none",
  borderRadius: "8px",
  px: 1.5,
  py: 0.75,
  "&:hover": {
    bgcolor: theme.palette.white.main300,
    color: theme.palette.primary.main,
  },
});

export const primaryContainedBtn = (theme: Theme) => ({
  bgcolor: theme.palette.primary.main,
  color: theme.palette.white.main,
  borderRadius: "8px",
  px: 2.5,
  py: 1,
  textTransform: "none",
  boxShadow: "none",
  "&:hover": {
    bgcolor: theme.palette.primary.dark,
    boxShadow: "none",
  },
});

export const secondaryOutlinedBtn = (theme: Theme) => ({
  bgcolor: theme.palette.white.main,
  color: theme.palette.black.main,
  border: `1px solid ${theme.palette.border.main}`,
  borderRadius: "8px",
  px: 2.5,
  py: 1,
  textTransform: "none",
  "&:hover": {
    borderColor: theme.palette.primary.main,
    bgcolor: theme.palette.white.main300,
  },
});

export const heroSection = (theme: Theme) => ({
  py: { xs: 3, md: 4 },
  background: `linear-gradient(180deg, ${theme.palette.primary.main100} 0%, ${theme.palette.white.main} 100%)`,
});

export const heroGrid = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", lg: "0.72fr 1.18fr" },
  gap: { xs: 3, lg: 3 },
  alignItems: "center",
};

export const heroPillBadge = (theme: Theme) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: 1,
  px: 1.75,
  py: 0.6,
  borderRadius: "999px",
  maxWidth: "260px",
  minWidth: "100px",
  bgcolor: theme.palette.white.main,
  border: `1px solid ${theme.palette.primary.main200}`,
  color: theme.palette.primary.main,
  mb: 2.5,
});

export const heroMiniCardsGrid = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(4, 1fr)" },
  gap: 1.5,
  mt: 4,
};

export const heroMiniCard = (theme: Theme) => ({
  bgcolor: theme.palette.white.main,
  border: `1px solid ${theme.palette.border.main}`,
  borderRadius: "10px",
  p: 1.5,
  cursor: "pointer",
  transition: "all 0.2s ease",
  "&:hover": {
    borderColor: theme.palette.primary.main,
    transform: "translateY(-2px)",
    boxShadow: `0 8px 20px ${alpha(theme.palette.primary.main, 0.08)}`,
  },
});

export const heroMiniIconBox = (theme: Theme) => ({
  width: 30,
  height: 30,
  borderRadius: "8px",
  bgcolor: theme.palette.primary.main100,
  color: theme.palette.primary.main,
  display: "grid",
  placeItems: "center",
  mb: 1,
});

export const dashboardMockupWrapper = {
  position: "relative" as const,
  width: "100%",
  maxWidth: { md: 800 },
  justifySelf: { lg: "end" },
};

export const dashboardMockupFrame = (theme: Theme) => ({
  borderRadius: "16px",
  border: `1px solid ${theme.palette.border.main}`,
  bgcolor: theme.palette.white.main,
  overflow: "hidden",
  boxShadow: `0 20px 50px ${alpha(theme.palette.primary.main, 0.12)}`,
});

export const dashboardMockupTopBar = (theme: Theme) => ({
  display: "flex",
  alignItems: "center",
  gap: 1,
  px: 2,
  py: 1.25,
  borderBottom: `1px solid ${theme.palette.border.main}`,
  bgcolor: theme.palette.white.main300,
});

export const browserDot = (color: string) => ({
  width: 10,
  height: 10,
  borderRadius: "50%",
  bgcolor: color,
});

export const dashboardPreviewImgStyle = {
  display: "block",
  width: "100%",
  height: "auto",
  objectFit: "cover" as const,
};

export const floatingContestCard = (theme: Theme) => ({
  position: { xs: "relative", sm: "absolute" } as const,
  right: { sm: -12 },
  bottom: { sm: -20 },
  mt: { xs: 2, sm: 0 },
  width: { xs: "100%", sm: 310 },
  bgcolor: theme.palette.white.main,
  border: `1px solid ${theme.palette.primary.main200}`,
  borderRadius: "12px",
  p: 2,
  boxShadow: `0 14px 32px ${alpha(theme.palette.black.main, 0.1)}`,
});

export const sectionSpacing = {
  py: { xs: 3, md: 5 },
};

export const tintedSection = (theme: Theme) => ({
  ...sectionSpacing,
  bgcolor: theme.palette.white.main300,
});

export const sectionHeaderCenter = {
  ...flexColumn,
  textAlign: "center" as const,
  maxWidth: 640,
  mx: "auto",
  mb: 3,
};

export const featuresGrid = {
  display: "grid",
  gridTemplateColumns: {
    xs: "1fr",
    sm: "repeat(2, 1fr)",
    md: "repeat(3, 1fr)",
  },
  gap: 2.5,
};

export const featureCard = (theme: Theme) => ({
  ...flexColumn,
  bgcolor: theme.palette.white.main,
  border: `1px solid ${theme.palette.border.main}`,
  borderRadius: "14px",
  p: 3,
  justifyContent: "space-between",
  gap: 2,
  transition: "all 0.2s ease",
  cursor: "pointer",
  "&:hover": {
    borderColor: theme.palette.primary.main200,
    transform: "translateY(-3px)",
    boxShadow: `0 12px 28px ${alpha(theme.palette.primary.main, 0.08)}`,
  },
});

export const featureIconBox = (theme: Theme) => ({
  width: 44,
  height: 44,
  borderRadius: "10px",
  bgcolor: theme.palette.primary.main100,
  color: theme.palette.primary.main,
  display: "grid",
  placeItems: "center",
});

export const showcaseGrid = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", lg: "0.95fr 1.35fr" },
  gap: { xs: 4, lg: 5 },
  alignItems: "center",
};

export const showcasePanel = (theme: Theme) => ({
  bgcolor: theme.palette.white.main,
  border: `1px solid ${theme.palette.border.main}`,
  borderRadius: "16px",
  p: { xs: 2, sm: 3 },
  boxShadow: `0 16px 40px ${alpha(theme.palette.primary.main, 0.07)}`,
});

export const showcaseTabStrip = (theme: Theme) => ({
  display: "flex",
  flexWrap: "wrap",
  gap: 1,
  pb: 2,
  mb: 2.5,
  borderBottom: `1px solid ${theme.palette.border.main}`,
});

export const showcaseTabBtn = (theme: Theme, active: boolean) => ({
  borderRadius: "8px",
  px: 1.75,
  py: 0.75,
  textTransform: "none",
  bgcolor: active ? theme.palette.primary.main : theme.palette.white.main300,
  color: active ? theme.palette.white.main : theme.palette.appText.main,
  "&:hover": {
    bgcolor: active
      ? theme.palette.primary.dark
      : theme.palette.primary.main100,
  },
});

export const innerMetricCard = (theme: Theme) => ({
  border: `1px solid ${theme.palette.border.main}`,
  borderRadius: "12px",
  p: 2,
  bgcolor: theme.palette.white.main,
});

export const roadmapsLayout = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", lg: "0.9fr 2.1fr" },
  gap: 4,
  alignItems: "center",
};

export const roadmapsCarouselRow = (theme: Theme) => ({
  display: "flex",
  gap: 2,
  overflowX: "auto",
  scrollBehavior: "smooth",
  pb: 1.5,
  "&::-webkit-scrollbar": { height: 6 },
  "&::-webkit-scrollbar-thumb": {
    bgcolor: theme.palette.secondary.main500,
    borderRadius: "10px",
  },
});

export const roadmapCard = (theme: Theme) => ({
  minWidth: 235,
  maxWidth: 255,
  flexShrink: 0,
  bgcolor: theme.palette.white.main,
  border: `1px solid ${theme.palette.border.main}`,
  borderRadius: "14px",
  p: 2.5,
  cursor: "pointer",
  transition: "all 0.2s ease",
  "&:hover": {
    borderColor: theme.palette.primary.main,
    boxShadow: `0 10px 24px ${alpha(theme.palette.primary.main, 0.08)}`,
  },
});

export const carouselArrowBtn = (theme: Theme) => ({
  border: `1px solid ${theme.palette.border.main}`,
  bgcolor: theme.palette.white.main,
  color: theme.palette.black.main,
  "&:hover": {
    borderColor: theme.palette.primary.main,
    bgcolor: theme.palette.primary.main100,
  },
});

export const testimonialsGrid = {
  display: "grid",
  gridTemplateColumns: {
    xs: "1fr",
    sm: "repeat(2, 1fr)",
    lg: "repeat(4, 1fr)",
  },
  gap: 2.5,
};

export const testimonialCard = (theme: Theme) => ({
  ...flexColumn,
  bgcolor: theme.palette.white.main,
  border: `1px solid ${theme.palette.border.main}`,
  borderRadius: "14px",
  p: 2.5,
  justifyContent: "space-between",
  gap: 2.5,
});

export const faqLayout = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", md: "0.9fr 1.4fr" },
  gap: { xs: 3, md: 5 },
  alignItems: "start",
};

export const faqAccordion = (theme: Theme) => ({
  bgcolor: theme.palette.white.main,
  border: `1px solid ${theme.palette.border.main}`,
  borderRadius: "12px !important",
  boxShadow: "none",
  mb: 1.5,
  "&::before": { display: "none" },
});

export const ctaBannerBox = (theme: Theme) => ({
  ...flexSpacebetween,
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.main800} 100%)`,
  color: theme.palette.white.main,
  borderRadius: "20px",
  p: { xs: 3.5, md: 5 },
  flexDirection: { xs: "column", md: "row" },
  alignItems: { xs: "flex-start", md: "center" },
  gap: 3,
  boxShadow: `0 20px 44px ${alpha(theme.palette.primary.main, 0.25)}`,
});

export const ctaWhiteBtn = (theme: Theme) => ({
  bgcolor: theme.palette.white.main,
  color: theme.palette.primary.main,
  borderRadius: "10px",
  px: 3,
  py: 1.25,
  textTransform: "none",
  flexShrink: 0,
  "&:hover": {
    bgcolor: theme.palette.white.main300,
  },
});

export const footerWrapper = (theme: Theme) => ({
  borderTop: `1px solid ${theme.palette.border.main}`,
  bgcolor: theme.palette.white.main,
  pt: 6,
  pb: 4,
});

export const footerGrid = {
  display: "grid",
  justifyItems: "center",
  gridTemplateColumns: {
    xs: "1fr",
    sm: "repeat(2, 1fr)",
    md: "1.4fr repeat(1, 0.8fr) 1.3fr",
  },
  gap: 4,
  pb: 5,
};

export const footerLink = (theme: Theme) => ({
  color: theme.palette.black.secondary,
  cursor: "pointer",
  display: "block",
  py: 0.4,
  "&:hover": {
    color: theme.palette.primary.main,
  },
});

export const liveDashboardShell = (theme: Theme) => ({
  display: "grid",
  gridTemplateColumns: { xs: "1fr", md: "150px 1fr" },
  bgcolor: theme.palette.white.main300,
  minHeight: 460,
});

export const liveDashboardSidebar = (theme: Theme) => ({
  bgcolor: theme.palette.black.main,
  color: theme.palette.white.main,
  p: 1,
  display: { xs: "none", md: "flex" },
  flexDirection: "column",
  gap: 0.5,
});

export const liveSidebarItem = (theme: Theme, active: boolean) => ({
  display: "flex",
  alignItems: "center",
  px: 0.5,
  py: 0.9,
  borderRadius: "8px",
  cursor: "pointer",
  bgcolor: active ? theme.palette.primary.main : "transparent",
  color: active ? theme.palette.white.main : theme.palette.border.main,
  "&:hover": {
    bgcolor: active
      ? theme.palette.primary.dark
      : alpha(theme.palette.white.main, 0.08),
  },
});

export const labelSidebarItem = (theme: Theme, active: boolean) => ({
  display: "flex",
  alignItems: "center",
  px: 1,
  py: 0.9,
  borderRadius: "8px",
  cursor: "pointer",
  color: active ? theme.palette.white.main : theme.palette.border.main,
});

export const liveDashboardBody = {
  ...flexColumn,
  p: 1.5,
  gap: 1.25,
  minWidth: 0,
};

export const liveKpiGrid = {
  display: "grid",
  gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(5, 1fr)" },
  gap: 1,
};

export const liveMidGrid = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", sm: "1fr 0.8fr 1.15fr" },
  gap: 1.25,
};

export const liveMiniCard = (theme: Theme) => ({
  bgcolor: theme.palette.white.main,
  border: `1px solid ${theme.palette.border.main}`,
  borderRadius: "10px",
  p: 1,
  minWidth: 0,
});

export const streakBadge = (theme: Theme) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: 0.5,
  px: 1.25,
  py: 0.4,
  borderRadius: "999px",
  bgcolor: theme.palette.secondary.main400,
  border: `1px solid ${theme.palette.secondary.main500}`,
  color: theme.palette.primary.main800,
});

export const disciplineRing = (theme: Theme) => ({
  width: 68,
  height: 68,
  borderRadius: "50%",
  border: `6px solid ${theme.palette.primary.main}`,
  borderRightColor: theme.palette.primary.main100,
  display: "grid",
  placeItems: "center",
  mx: "auto",
  my: 1,
});

export const heatmapCell = (theme: Theme, level: number) => {
  const colors = [
    theme.palette.white.main300,
    theme.palette.primary.main100,
    theme.palette.primary.main200,
    theme.palette.primary.main,
  ];
  return {
    height: 12,
    borderRadius: "3px",
    bgcolor: colors[level] ?? theme.palette.white.main300,
  };
};

export const launchIconStyle = (theme: any) => ({
  display: { xs: "none", sm: "grid" },
  placeItems: "center",
  width: 64,
  height: 64,
  borderRadius: "16px",
  bgcolor: theme.palette.primary.main200,
  color: theme.palette.primary.main,
  flexShrink: 0,
});

export const linearProgressStyle = (theme: any) => ({
  height: 8,
  borderRadius: 4,
  bgcolor: theme.palette.primary.main100,
  "& .MuiLinearProgress-bar": {
    bgcolor: theme.palette.primary.main,
  },
});

export const taskTagStyle = (theme: any) => ({
  px: 1.25,
  py: 0.4,
  borderRadius: "6px",
  bgcolor: theme.palette.primary.main100,
  color: theme.palette.primary.main,
});

export const exploreButtonStyle = (theme: any) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: 0.75,
  color: theme.palette.primary.main,
});

export const liveDashboard = {
  ...flexSpacebetween,
  alignItems: "center",
  flexWrap: "wrap",
  gap: 1,
};

export const todaysPlanDashboard = {
  ...flexSpacebetween,
  alignItems: "center",
  cursor: "pointer",
  py: 0.25,
};

export const studyPlanLinearProgress = (theme: any) => ({
  height: 5,
  borderRadius: 4,
  mt: 0.5,
  bgcolor: theme.palette.primary.main100,
  "& .MuiLinearProgress-bar": {
    bgcolor: theme.palette.primary.main,
  },
});

export const weeklyACtiviyDashboardWrapper = {
  display: "grid",
  gridTemplateColumns: "repeat(7, 1fr)",
  gap: 0.5,
  mb: 0.5,
  textAlign: "center",
};

export const liveMiniCardWrapper = {
  ...flexSpacebetween,
  alignItems: "center",
  gap: 1,
  mb: 1,
};

export const fiteredPatternStyle = (theme: any) => ({
  p: 1,
  borderRadius: "8px",
  border: `1px solid ${theme.palette.border.main}`,
  cursor: "pointer",
  "&:hover": {
    borderColor: theme.palette.primary.main,
  },
});

export const upcommingContestWrapper = {
  display: "flex",
  alignItems: "center",
  gap: 0.75,
  mb: 0.5,
};

export const footerStyle = (theme: any) => ({
  pt: 3,
  borderTop: `1px solid ${theme.palette.border.main}`,
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "space-between",
  gap: 2,
});

export const roadmapLinearProgress = (theme: any) => ({
  height: 6,
  borderRadius: 4,
  bgcolor: theme.palette.primary.main100,
  "& .MuiLinearProgress-bar": {
    bgcolor: theme.palette.primary.main,
  },
});

export const arrowButtonStyleWRapper = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 1.5,
  mt: 3.5,
};
