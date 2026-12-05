import type { NotesFolder } from "./notesDocs.types";

export const getFolderPath = (
  folder: NotesFolder,
  folders: NotesFolder[],
) => {
  const foldersById = new Map(folders.map((entry) => [entry._id, entry]));
  const path = [folder.name];
  const visited = new Set([folder._id]);
  let parentFolderId = folder.parentFolderId;

  while (parentFolderId && !visited.has(parentFolderId)) {
    const parent = foldersById.get(parentFolderId);
    if (!parent) break;

    visited.add(parent._id);
    path.unshift(parent.name);
    parentFolderId = parent.parentFolderId;
  }

  return path.join(" / ");
};
