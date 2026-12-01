import { Button, OutlinedInput, Typography } from "@mui/material";
import { useState } from "react";

import { blockGap } from "../notesDocs.styles";
import type { CreateFolderModalProps } from "../notesDocs.types";

import ReusableModal from "@/components/ModalBox/ModalBox";
import { useCreateFolderMutation } from "@/services/notesDocsApi";

const CreateFolderModal = ({ open, onClose }: CreateFolderModalProps) => {
  const [name, setName] = useState("");
  const [createFolder, { isLoading }] = useCreateFolderMutation();

  const handleCreate = async () => {
    if (!name.trim()) return;
    try {
      await createFolder({ name: name.trim() }).unwrap();
      setName("");
      onClose();
    } catch (err) {
      console.error("Create folder failed", err);
    }
  };

  return (
    <ReusableModal
      open={open}
      onClose={onClose}
      heading={<Typography variant="h6-bold">Create New Folder</Typography>}
      actions={
        <>
          <Button variant="outlined" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="contained"
            disabled={!name.trim() || isLoading}
            onClick={handleCreate}
          >
            Create
          </Button>
        </>
      }
    >
      <Typography variant="body-bold" sx={blockGap}>
        Folder Name
      </Typography>
      <OutlinedInput
        fullWidth
        placeholder="e.g. System Design, DSA Notes"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    </ReusableModal>
  );
};

export default CreateFolderModal;
