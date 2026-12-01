import { Button, OutlinedInput, Typography, useTheme } from "@mui/material";
import { useState } from "react";

import { blockGap } from "../notesDocs.styles";
import type { EditFolderModalProps } from "../notesDocs.types";

import ReusableModal from "@/components/ModalBox/ModalBox";

const EditFolderModalContent = ({
  open,
  folder,
  onClose,
  onSave,
  isLoading,
}: EditFolderModalProps) => {
  const theme = useTheme();

  const [name, setName] = useState(() => folder?.name ?? "");

  const handleSave = async () => {
    if (!name.trim() || !folder) return;
    await onSave(folder._id, name.trim());
    onClose();
  };

  return (
    <ReusableModal
      open={open}
      onClose={onClose}
      heading={<Typography variant="h6-bold">Rename Folder</Typography>}
      actions={
        <>
          <Button variant="outlined" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="contained"
            disabled={!name.trim() || isLoading}
            onClick={handleSave}
            sx={{
              backgroundColor: theme.palette.primary.main,
              "&:hover": { backgroundColor: theme.palette.primary.dark },
            }}
          >
            Save
          </Button>
        </>
      }
    >
      <Typography variant="body-bold" sx={blockGap}>
        Folder Name
      </Typography>
      <OutlinedInput
        fullWidth
        placeholder="Enter new folder name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSave();
        }}
      />
    </ReusableModal>
  );
};

const EditFolderModal = (props: EditFolderModalProps) => (
  <EditFolderModalContent key={props.folder?._id ?? "no-folder"} {...props} />
);

export default EditFolderModal;
