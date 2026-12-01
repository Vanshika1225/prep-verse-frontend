import { Button, OutlinedInput, Typography, useTheme } from "@mui/material";
import { useState } from "react";

import { blockGap, textAreaStyle } from "../notesDocs.styles";
import type { EditItemModalProps } from "../notesDocs.types";

import ReusableModal from "@/components/ModalBox/ModalBox";

const EditItemModalContent = ({
  open,
  item,
  onClose,
  onSave,
  isLoading,
}: EditItemModalProps) => {
  const theme = useTheme();

  const [title, setTitle] = useState(item?.title ?? "");
  const [content, setContent] = useState(item?.content ?? "");
  const [linkUrl, setLinkUrl] = useState(item?.linkUrl ?? "");

  const handleSave = async () => {
    if (!title.trim() || !item) return;

    await onSave(item._id, {
      title: title.trim(),
      ...(item.type === "note" ? { content } : {}),
      ...(item.type === "link" ? { linkUrl } : {}),
    });
    onClose();
  };

  return (
    <ReusableModal
      open={open}
      onClose={onClose}
      heading={
        <Typography variant="h6-bold">
          Edit {item?.type ? item.type.toUpperCase() : "File"}
        </Typography>
      }
      actions={
        <>
          <Button variant="outlined" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="contained"
            disabled={!title.trim() || isLoading}
            onClick={handleSave}
            sx={{
              backgroundColor: theme.palette.primary.main,
              "&:hover": { backgroundColor: theme.palette.primary.dark },
            }}
          >
            Save Changes
          </Button>
        </>
      }
    >
      <Typography variant="body-bold" sx={blockGap}>
        Title
      </Typography>
      <OutlinedInput
        fullWidth
        placeholder="Enter title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        sx={{ mb: 2 }}
      />

      {item?.type === "note" && (
        <>
          <Typography variant="body-bold" sx={blockGap}>
            Content
          </Typography>

          <textarea
            placeholder="Write your note content..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={5}
            style={{
              ...textAreaStyle,
            }}
          />
        </>
      )}

      {item?.type === "link" && (
        <>
          <Typography variant="body-bold" sx={blockGap}>
            Link URL
          </Typography>
          <OutlinedInput
            fullWidth
            placeholder="https://example.com"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            sx={{ mb: 2 }}
          />
        </>
      )}
    </ReusableModal>
  );
};

const EditItemModal = (props: EditItemModalProps) => (
  <EditItemModalContent
    key={JSON.stringify([
      props.item?._id,
      props.item?.title,
      props.item?.content,
      props.item?.linkUrl,
      props.item?.type,
    ])}
    {...props}
  />
);

export default EditItemModal;
