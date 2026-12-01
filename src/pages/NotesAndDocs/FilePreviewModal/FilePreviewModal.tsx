import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";
import LinkRoundedIcon from "@mui/icons-material/LinkRounded";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import PictureAsPdfRoundedIcon from "@mui/icons-material/PictureAsPdfRounded";
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
  useTheme,
} from "@mui/material";

import {
  contentStyle,
  fileModalPreviewHeader,
  flexCenter,
  flexColumn,
  linkStyleWrapper,
  visitLinkButton,
} from "../notesDocs.styles";
import type { FilePreviewModalProps } from "../notesDocs.types";

import { getAccessToken } from "@/utils/authMethods";

const FilePreviewModal = ({ open, onClose, data }: FilePreviewModalProps) => {
  const theme = useTheme();
  if (!data) return null;

  const title = data.title;
  const type = data.type;
  const content = "content" in data ? data.content : "";
  const linkUrl = "linkUrl" in data ? data.linkUrl : "";

  const apiUrl = (import.meta.env["VITE_API_URL"] as string | undefined) ?? "";
  const token = getAccessToken();

  let filePreviewUrl = "";
  if ("fileUrl" in data && data.fileUrl) {
    filePreviewUrl = data.fileUrl.startsWith("http")
      ? data.fileUrl
      : `${apiUrl}${data.fileUrl}`;
  } else if ("_id" in data && data._id && data.type === "file") {
    filePreviewUrl = `${apiUrl}/api/notes-docs/items/${data._id}/download?token=${encodeURIComponent(token ?? "")}`;
  }

  const getItemIcon = (theme: any) => {
    switch (type) {
      case "file":
        return (
          <PictureAsPdfRoundedIcon
            sx={{ color: theme.palette.error.main, fontSize: 28 }}
          />
        );
      case "link":
        return (
          <LinkRoundedIcon
            sx={{ color: theme.palette.primary.main800, fontSize: 28 }}
          />
        );
      default:
        return (
          <DescriptionRoundedIcon
            sx={{ color: theme.palette.primary.main, fontSize: 28 }}
          />
        );
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      sx={{
        "& .MuiDialog-paper": {
          borderRadius: "16px",
          overflow: "hidden",
        },
      }}
    >
      <DialogTitle sx={fileModalPreviewHeader}>
        <Box sx={flexCenter}>
          {getItemIcon(theme)}
          <Box sx={flexColumn}>
            <Typography
              variant="p-bold"
              sx={{ color: theme.palette.black.main }}
            >
              {title}
            </Typography>
            <Typography
              variant="body-medium"
              sx={{
                color: theme.palette.black.secondary,
                textTransform: "capitalize",
              }}
            >
              {type} preview
            </Typography>
          </Box>
        </Box>

        <Box sx={flexCenter}>
          {(filePreviewUrl || linkUrl) && (
            <IconButton
              size="small"
              onClick={() => window.open(filePreviewUrl || linkUrl, "_blank")}
              title="Open in new tab"
              sx={{ color: theme.palette.black.secondary }}
            >
              <OpenInNewRoundedIcon sx={{ fontSize: 18 }} />
            </IconButton>
          )}
          <IconButton
            size="small"
            onClick={onClose}
            sx={{ color: theme.palette.black.secondary }}
          >
            <CloseRoundedIcon sx={{ fontSize: 20 }} />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ p: 0, minHeight: 450, maxHeight: "80vh" }}>
        {type === "file" && filePreviewUrl && (
          <Box sx={{ width: "100%", height: "72vh" }}>
            <iframe
              src={filePreviewUrl}
              title={title}
              width="100%"
              height="100%"
              style={{ border: "none" }}
            />
          </Box>
        )}

        {type === "note" && (
          <Box sx={{ p: 3 }}>
            <Typography variant="body1-medium" sx={contentStyle}>
              {content ?? "No Content available in this note."}
            </Typography>
          </Box>
        )}

        {type === "link" && (
          <Box sx={linkStyleWrapper}>
            <LinkRoundedIcon
              sx={{ fontSize: 48, color: theme.palette.primary.main800 }}
            />
            <Typography variant="h6-bold">{title}</Typography>
            <Chip
              label={linkUrl}
              variant="outlined"
              sx={{ maxWidth: "100%", overflow: "hidden" }}
            />
            <Button
              variant="contained"
              startIcon={<OpenInNewRoundedIcon />}
              onClick={() => window.open(linkUrl, "_blank")}
              sx={visitLinkButton}
            >
              Visit Link
            </Button>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default FilePreviewModal;
