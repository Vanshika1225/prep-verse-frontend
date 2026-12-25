export const formatRelativeTime = (dateStr: string): string => {
  if (!dateStr) return "Recently";
  const diffMs = Date.now() - new Date(dateStr).getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  if (diffHours < 1) return "Just now";
  if (diffHours === 1) return "1 hour ago";
  if (diffHours < 24) return `${diffHours} hours ago`;
  const diffDays = Math.floor(diffHours / 24);
  return diffDays === 1 ? "1 day ago" : `${diffDays} days ago`;
};

export const getInitials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

export const splitLines = (value: string) =>
  value
    .split(/[\n,]/)
    .map((item) => item.trim())
    .filter(Boolean);

export const fieldErrorKey = (
  section: string,
  field: string,
  index?: number,
) => (index === undefined ? `${section}.${field}` : `${section}.${index}.${field}`);

export const toDateInputValue = (value: string) => {
  if (!value || value === "Present") return "";
  const timestamp = Date.parse(value);
  return Number.isNaN(timestamp) ? "" : new Date(timestamp).toISOString().slice(0, 10);
};

export const formatResumeDate = (value: string) => {
  if (!value || value === "Present" || /^\d{4}$/.test(value.trim())) return value;

  const date = toDateInputValue(value);
  if (!date) return value;

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00.000Z`));
};

export const shiftCalendarYear = (value: string, years: number) => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return "";

  const year = Number(match[1]) + years;
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1 || month < 1 || month > 12) return "";

  const sourceLastDay = new Date(
    Date.UTC(Number(match[1]), month, 0),
  ).getUTCDate();
  if (day < 1 || day > sourceLastDay) return "";

  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();

  return `${year.toString().padStart(4, "0")}-${match[2]}-${Math.min(day, lastDay)
    .toString()
    .padStart(2, "0")}`;
};
