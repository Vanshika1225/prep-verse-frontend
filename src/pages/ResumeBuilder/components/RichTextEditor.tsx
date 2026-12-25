import FormatBoldRoundedIcon from "@mui/icons-material/FormatBoldRounded";
import FormatItalicRoundedIcon from "@mui/icons-material/FormatItalicRounded";
import FormatListBulletedRoundedIcon from "@mui/icons-material/FormatListBulletedRounded";
import FormatUnderlinedRoundedIcon from "@mui/icons-material/FormatUnderlinedRounded";
import LinkRoundedIcon from "@mui/icons-material/LinkRounded";
import { Box, IconButton, Typography } from "@mui/material";
import { Placeholder } from "@tiptap/extensions/placeholder";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useEffect } from "react";

import { resumeBuilderStyles } from "../style";
import type { RichTextEditorProps } from "../types";
import { sanitizeRichText, toEditorHtml } from "../utils/richText";

const RichTextEditor = ({ value, onChange, error }: RichTextEditorProps) => {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        blockquote: false,
        code: false,
        codeBlock: false,
        heading: false,
        horizontalRule: false,
        link: { openOnClick: false },
        orderedList: false,
        strike: false,
      }),
      Placeholder.configure({
        placeholder:
          "Describe your achievements. Use the toolbar to format your text.",
      }),
    ],
    content: toEditorHtml(value),
    immediatelyRender: false,
    editorProps: {
      attributes: {
        "aria-label": "Job description and achievements",
        "aria-multiline": "true",
        role: "textbox",
      },
    },
    onUpdate: ({ editor: currentEditor }) =>
      onChange(sanitizeRichText(currentEditor.getHTML())),
  });

  useEffect(() => {
    if (!editor) return;
    const content = toEditorHtml(value);
    if (editor.getHTML() !== content) {
      editor.commands.setContent(content, { emitUpdate: false });
    }
  }, [editor, value]);

  const addLink = () => {
    if (!editor) {
      return;
    }
    const rawUrl = window.prompt("Enter a URL");
    if (!rawUrl) {
      return;
    }

    const href = /^(https?:\/\/|mailto:)/i.test(rawUrl)
      ? rawUrl
      : `https://${rawUrl}`;
    try {
      const url = new URL(href);
      if (!["http:", "https:", "mailto:"].includes(url.protocol)) {
        return;
      }
      editor
        .chain()
        .focus()
        .extendMarkRange("link")
        .setLink({ href: url.href })
        .run();
    } catch {
      return;
    }
  };

  return (
    <Box
      sx={(theme) => resumeBuilderStyles.richTextEditor(theme, Boolean(error))}
    >
      <Box
        sx={(theme) => resumeBuilderStyles.richTextToolbar(theme)}
        aria-label="Text formatting"
        onMouseDown={(event) => event.preventDefault()}
      >
        <IconButton
          aria-label="Bold"
          aria-pressed={editor?.isActive("bold") ?? false}
          disabled={!editor}
          size="small"
          title="Bold"
          onClick={() => editor?.chain().focus().toggleBold().run()}
        >
          <FormatBoldRoundedIcon fontSize="small" />
        </IconButton>
        <IconButton
          aria-label="Italic"
          aria-pressed={editor?.isActive("italic") ?? false}
          disabled={!editor}
          size="small"
          title="Italic"
          onClick={() => editor?.chain().focus().toggleItalic().run()}
        >
          <FormatItalicRoundedIcon fontSize="small" />
        </IconButton>
        <IconButton
          aria-label="Underline"
          aria-pressed={editor?.isActive("underline") ?? false}
          disabled={!editor}
          size="small"
          title="Underline"
          onClick={() => editor?.chain().focus().toggleUnderline().run()}
        >
          <FormatUnderlinedRoundedIcon fontSize="small" />
        </IconButton>
        <IconButton
          aria-label="Bulleted list"
          aria-pressed={editor?.isActive("bulletList") ?? false}
          disabled={!editor}
          size="small"
          title="Bulleted list"
          onClick={() => editor?.chain().focus().toggleBulletList().run()}
        >
          <FormatListBulletedRoundedIcon fontSize="small" />
        </IconButton>
        <IconButton
          aria-label="Add link"
          disabled={!editor}
          size="small"
          title="Add link"
          onClick={addLink}
        >
          <LinkRoundedIcon fontSize="small" />
        </IconButton>
      </Box>
      <EditorContent editor={editor} />
      {error && (
        <Typography
          variant="caption"
          color="error"
          sx={resumeBuilderStyles.validationError}
          role="alert"
        >
          {error}
        </Typography>
      )}
    </Box>
  );
};

export default RichTextEditor;
