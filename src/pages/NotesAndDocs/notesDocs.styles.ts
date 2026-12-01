import { type SxProps, type Theme } from "@mui/material";

export const flexColumn = {
  display: "flex",
  flexDirection: "column",
};

export const commonStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

export const flexCenter = { display: "flex", alignItems: "center", gap: 1.5 };

export const blockGap = { mb: 0.5, display: "block" };

export const pageContainerSx: SxProps<Theme> = {
  ...flexColumn,
  backgroundColor: (theme) => theme.palette.white.main300,
  gap: 2,
};

export const headerBannerSx: SxProps<Theme> = {
  backgroundColor: (theme) => theme.palette.primary.main100,
  borderRadius: "20px",
  p: { xs: 2.5, md: 3 },
  display: "flex",
  flexDirection: { xs: "column", md: "row" },
  justifyContent: "space-between",
  alignItems: { xs: "flex-start", md: "center" },
  gap: 2.5,
  position: "relative",
  overflow: "hidden",
  border: (theme) => `1px solid ${theme.palette.secondary.main100}`,
};

export const libraryProgressCardSx: SxProps<Theme> = {
  backgroundColor: (theme) => theme.palette.white.main,
  borderRadius: "16px",
  p: 2,
  px: 2.5,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 3,
  minWidth: { xs: "100%", sm: 280 },
  boxShadow: "0 4px 16px rgba(80, 35, 231, 0.06)",
  border: (theme) => `1px solid ${theme.palette.border.main}`,
};

export const filterBarWrapperSx: SxProps<Theme> = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 2,
  py: 0.5,
};

export const pillTabsContainerSx: SxProps<Theme> = {
  display: "flex",
  flexWrap: "wrap",
  gap: 1.25,
  alignItems: "center",
};

export const filterPillButtonSx = (active: boolean): SxProps<Theme> => ({
  borderRadius: "999px",
  px: 2,
  py: 0.75,
  fontSize: "13px",
  fontWeight: active ? 600 : 500,
  textTransform: "none",
  backgroundColor: (theme) =>
    active ? theme.palette.primary.main : theme.palette.white.main,
  color: (theme) =>
    active ? theme.palette.white.main : theme.palette.black.secondary,
  border: (theme) =>
    active ? "none" : `1px solid ${theme.palette.border.main}`,
  boxShadow: active ? "0 4px 12px rgba(80, 35, 231, 0.25)" : "none",
  "&:hover": {
    backgroundColor: (theme) =>
      active ? theme.palette.primary.dark : theme.palette.white.main500,
  },
});

export const sectionCardSx: SxProps<Theme> = {
  backgroundColor: (theme) => theme.palette.white.main,
  borderRadius: "8px",
  p: { xs: 0.5, md: 1 },
  border: (theme) => `1px solid ${theme.palette.border.main}`,
  boxShadow: "0 2px 8px rgba(0,0,0,0.02)",
};

export const twoRowScrollContainerSx: SxProps<Theme> = {
  maxHeight: { xs: "auto", sm: 380 },
  overflowY: "auto",
  overflowX: "hidden",
  pr: 1,
  "&::-webkit-scrollbar": {
    width: "6px",
  },
  "&::-webkit-scrollbar-track": {
    background: (theme: any) => theme.palette.primary.main100,
    borderRadius: "8px",
  },
  "&::-webkit-scrollbar-thumb": {
    background: (theme: any) => theme.palette.primary.main200,
    borderRadius: "8px",
    "&:hover": {
      background: (theme: any) => theme.palette.secondary.main300,
    },
  },
};

export const folderCardSx: SxProps<Theme> = {
  ...flexColumn,
  backgroundColor: (theme) => theme.palette.white.main,
  borderRadius: "14px",
  p: 2,
  border: (theme) => `1px solid ${theme.palette.border.main}`,
  justifyContent: "space-between",
  minHeight: 125,
  transition: "all 0.2s ease-in-out",
  cursor: "pointer",
  "&:hover": {
    transform: "translateY(-2px)",
    boxShadow: "0 6px 18px rgba(0,0,0,0.05)",
    borderColor: (theme) => theme.palette.primary.main200,
  },
};

export const createFolderDashedBoxSx: SxProps<Theme> = {
  ...flexColumn,
  backgroundColor: (theme) => theme.palette.white.main,
  borderRadius: "14px",
  border: (theme) => `1.5px dashed ${theme.palette.secondary.main}`,
  alignItems: "center",
  justifyContent: "center",
  minHeight: 125,
  cursor: "pointer",
  gap: 1,
  transition: "all 0.2s ease",
  "&:hover": {
    backgroundColor: (theme) => theme.palette.primary.main100,
    borderColor: (theme) => theme.palette.primary.main,
  },
};

export const resourceCardSx: SxProps<Theme> = {
  ...flexColumn,
  backgroundColor: (theme) => theme.palette.white.main,
  borderRadius: "14px",
  p: 2.2,
  mt: 2,
  border: (theme) => `1px solid ${theme.palette.border.main}`,
  justifyContent: "space-between",
  gap: 1.5,
  transition: "all 0.2s ease",
  "&:hover": {
    boxShadow: "0 6px 18px rgba(0,0,0,0.04)",
  },
};

export const sidebarCardSx: SxProps<Theme> = {
  backgroundColor: (theme) => theme.palette.white.main,
  borderRadius: "18px",
  p: 2.5,
  border: (theme) => `1px solid ${theme.palette.border.main}`,
};

export const statMiniTileSx = (bgColor: string): SxProps<Theme> => ({
  ...flexColumn,
  backgroundColor: bgColor,
  borderRadius: "12px",
  p: 1.5,
  gap: 0.5,
  border: (theme) => `1px solid ${theme.palette.border.main}`,
});

export const headerRowStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: 2,
  mb: 1,
};

export const fileModalPreviewHeader = (theme: any) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  py: 1.8,
  px: 2.5,
  borderBottom: `1px solid ${theme.palette.border.main}`,
  backgroundColor: theme.palette.black.main300,
});

export const contentStyle = (theme: any) => ({
  whiteSpace: "pre-wrap",
  lineHeight: 1.75,
  color: theme.palette.primary.main500,
  fontFamily: "inherit",
});

export const linkStyleWrapper = {
  ...flexColumn,
  p: 4,
  alignItems: "center",
  gap: 2,
  textAlign: "center",
};

export const visitLinkButton = (theme: any) => ({
  backgroundColor: theme.palette.primary.main,
  borderRadius: "10px",
  textTransform: "none",
  fontWeight: 600,
  mt: 1,
  "&:hover": { backgroundColor: theme.palette.primary.dark },
});

export const iconButtonSTyle = (theme: any) => ({
  border: `1px solid ${theme.palette.border.main}`,
  backgroundColor: theme.palette.white.main,
  boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
  "&:hover": {
    backgroundColor: theme.palette.primary.main100,
    borderColor: theme.palette.primary.main,
    color: theme.palette.primary.main,
  },
});

export const carouselStyle = (theme: any) => ({
  display: "flex",
  gap: 2,
  overflowX: "auto",
  scrollBehavior: "smooth",
  pb: 1.5,
  pt: 0.5,
  "&::-webkit-scrollbar": {
    height: "5px",
  },
  "&::-webkit-scrollbar-track": {
    backgroundColor: theme.palette.primary.main100,
    borderRadius: "4px",
  },
  "&::-webkit-scrollbar-thumb": {
    backgroundColor: theme.palette.primary.main200,
    borderRadius: "4px",
  },
});

export const myFileChipStyle = (theme: any) => ({
  backgroundColor: theme.palette.primary.main100,
  color: theme.palette.primary.main,
  fontWeight: 600,
  fontSize: "11px",
  borderRadius: "6px",
});

export const folderNameStyle = (theme: any) => ({
  color: theme.palette.black.main,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});

export const openPreviewIconStyle = (theme: any) => ({
  backgroundColor: theme.palette.primary.main100,
  color: theme.palette.primary.main,
  p: 0.6,
  mr: 0.5,
  "&:hover": { backgroundColor: theme.palette.primary.main200 },
});

export const resourceDescStyle = (theme: any) => ({
  color: theme.palette.black.secondary,
  mt: 0.5,
  display: "-webkit-box",
  WebkitLineClamp: 2,
  WebkitBoxOrient: "vertical",
  overflow: "hidden",
});

export const resourceIconStyle = (theme: any) => ({
  backgroundColor: theme.palette.primary.main100,
  color: theme.palette.primary.main,
  "&:hover": {
    backgroundColor: theme.palette.primary.main200,
  },
});

export const dateWrapper = (theme: any) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  pt: 1,
  borderTop: `1px solid ${theme.palette.border.main}`,
});

export const curatedByUsStyle = (theme: any) => ({
  backgroundColor: theme.palette.success.light,
  color: theme.palette.success.main,
  fontWeight: 600,
  fontSize: "11px",
  borderRadius: "6px",
});

export const trashChipStyle = (theme: any) => ({
  backgroundColor: theme.palette.error.light,
  color: theme.palette.error.main300,
  fontWeight: 600,
  fontSize: "11px",
  borderRadius: "6px",
});

export const trashHaveNoData = (theme: any) => ({
  p: 4,
  textAlign: "center",
  borderRadius: "12px",
  backgroundColor: theme.palette.primary.main200,
  border: `1px dashed ${theme.palette.border.main}`,
});

export const restoreIconButtonSTyle = (theme: any) => ({
  backgroundColor: theme.palette.primary.main100,
  color: theme.palette.success.main,
  "&:hover": {
    backgroundColor: theme.palette.success.light,
  },
});

export const deleteForeverIcon = (theme: any) => ({
  backgroundColor: theme.palette.primary.main100,
  color: theme.palette.error.main,
  "&:hover": {
    backgroundColor: theme.palette.error.light,
  },
});

export const libraryPercentageStyle = {
  top: 0,
  left: 0,
  bottom: 0,
  right: 0,
  position: "absolute",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

export const linearProgressSx = (theme: any) => ({
  height: 7,
  borderRadius: 4,
  backgroundColor: theme.palette.primary.main100,
  "& .MuiLinearProgress-bar": {
    borderRadius: 4,
    backgroundColor: theme.palette.primary.main,
  },
});

export const textAreaStyle = () => ({
  display: "block",
  position: "static",
  boxSizing: "border-box",
  width: "100%",
  minHeight: "110px",
  padding: "12px 14px",
  border: "1px solid #9e9e9e",
  borderRadius: "8px",
  fontFamily: "inherit",
  fontSize: "14px",
  resize: "vertical",
  outline: "none",
  backgroundColor: "transparent",
});
