import {
  Box,
  Button,
  MenuItem,
  OutlinedInput,
  Select,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import { useRef, useState } from "react";

import { blockGap, flexColumn, textAreaStyle } from "../notesDocs.styles";
import type { CreateItemModalProps, ItemType } from "../notesDocs.types";
import { getFolderPath } from "../notesDocs.utils";

import ReusableModal from "@/components/ModalBox/ModalBox";
import {
  useCreateItemMutation,
  useUploadItemMutation,
} from "@/services/notesDocsApi";

const CreateItemModal = ({
  open,
  onClose,
  defaultType = "note",
  folders,
}: CreateItemModalProps) => {
  const [type, setType] = useState<ItemType>(defaultType);
  const [titles, setTitles] = useState<Record<ItemType, string>>({
    note: "",
    file: "",
    link: "",
  });
  const [tagValues, setTagValues] = useState<Record<ItemType, string>>({
    note: "",
    file: "",
    link: "",
  });
  const [content, setContent] = useState("");
  const [linkUrl, setLinkUrl] = useState("");
  const [folderId, setFolderId] = useState<string>("");
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const title = titles[type];
  const tags = tagValues[type];
  const setTitle = (value: string) =>
    setTitles((previous) => ({ ...previous, [type]: value }));
  const setTags = (value: string) =>
    setTagValues((previous) => ({ ...previous, [type]: value }));

  const [createItem, { isLoading: isCreating }] = useCreateItemMutation();
  const [uploadItem, { isLoading: isUploading }] = useUploadItemMutation();

  const handleClose = () => {
    setType(defaultType);
    setTitles({ note: "", file: "", link: "" });
    setTagValues({ note: "", file: "", link: "" });
    setContent("");
    setLinkUrl("");
    setFolderId("");
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    onClose();
  };

  const handleSubmit = async () => {
    if (!title.trim()) return;

    if (type === "file") {
      if (!file) return;
      const formData = new FormData();
      formData.append("file", file);
      formData.append("title", title);
      if (tags) formData.append("tags", tags);
      if (folderId) formData.append("folderId", folderId);

      await uploadItem(formData).unwrap();
    } else {
      await createItem({
        type,
        title,
        content: type === "note" ? content : undefined,
        linkUrl: type === "link" ? linkUrl : undefined,
        tags: tags.split(",").map((t) => t.trim()),
        folderId: folderId || null,
      }).unwrap();
    }

    handleClose();
  };

  return (
    <ReusableModal
      open={open}
      onClose={handleClose}
      heading={<Typography variant="h6-bold">Add to Notes & Docs</Typography>}
      actions={
        <>
          <Button variant="outlined" onClick={handleClose}>
            Cancel
          </Button>
          <Button
            variant="contained"
            disabled={!title.trim() || isCreating || isUploading}
            onClick={handleSubmit}
          >
            Save
          </Button>
        </>
      }
    >
      <Tabs
        value={type}
        onChange={(_, val) => setType(val)}
        sx={{ mb: 2.5, borderBottom: 1, borderColor: "divider" }}
      >
        <Tab label="Note" value="note" />
        <Tab label="File Upload" value="file" />
        <Tab label="Link" value="link" />
      </Tabs>

      <Box sx={{ ...flexColumn, gap: 2 }}>
        <Box>
          <Typography variant="body-bold" sx={blockGap}>
            Title *
          </Typography>
          <OutlinedInput
            fullWidth
            placeholder="Enter title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </Box>

        <Box>
          <Typography variant="body-bold" sx={blockGap}>
            Select Folder
          </Typography>
          <Select
            size="small"
            fullWidth
            displayEmpty
            value={folderId}
            onChange={(e) => setFolderId(e.target.value)}
          >
            <MenuItem value="">(Root / No folder)</MenuItem>
            {folders.map((f) => (
              <MenuItem key={f._id} value={f._id}>
                {getFolderPath(f, folders)}
              </MenuItem>
            ))}
          </Select>
        </Box>

        {type === "note" && (
          <Box>
            <Typography variant="body-bold" sx={blockGap}>
              Note Content
            </Typography>

            <textarea
              placeholder="Write your note here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={4}
              style={textAreaStyle}
            />
          </Box>
        )}

        {type === "file" && (
          <Box>
            <Typography variant="body-bold" sx={blockGap}>
              Upload Document (PDF, Word, etc.)
            </Typography>
            <input
              type="file"
              ref={fileInputRef}
              onChange={(e) => {
                if (e.target.files?.[0]) {
                  setFile(e.target.files[0]);
                  if (!title) setTitle(e.target.files[0].name);
                }
              }}
            />
          </Box>
        )}

        {type === "link" && (
          <Box>
            <Typography variant="body-bold" sx={blockGap}>
              Web URL *
            </Typography>
            <OutlinedInput
              fullWidth
              placeholder="https://example.com/guide"
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
            />
          </Box>
        )}

        <Box>
          <Typography variant="body-bold" sx={blockGap}>
            Tags (comma separated)
          </Typography>
          <OutlinedInput
            fullWidth
            placeholder="DSA, System Design, Trees"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          />
        </Box>
      </Box>
    </ReusableModal>
  );
};

export default CreateItemModal;
