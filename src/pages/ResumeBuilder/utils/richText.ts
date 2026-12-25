import DOMPurify from "dompurify";

const allowedTags = [
  "b",
  "strong",
  "i",
  "em",
  "u",
  "ul",
  "ol",
  "li",
  "p",
  "div",
  "br",
  "a",
];

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export const sanitizeRichText = (value: string) =>
  DOMPurify.sanitize(value, {
    ALLOWED_TAGS: allowedTags,
    ALLOWED_ATTR: ["href"],
    ALLOW_DATA_ATTR: false,
    ALLOW_ARIA_ATTR: false,
    ALLOWED_URI_REGEXP: /^(?:(?:https?|mailto):)/i,
  });

export const toEditorHtml = (value: string) => {
  if (/<\/?(?:b|strong|i|em|u|ul|ol|li|p|div|br|a)\b/i.test(value)) {
    return sanitizeRichText(value);
  }

  const lines = value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  if (!lines.length) return "<p></p>";

  return `<ul>${lines
    .map((line) => `<li><p>${escapeHtml(line)}</p></li>`)
    .join("")}</ul>`;
};
