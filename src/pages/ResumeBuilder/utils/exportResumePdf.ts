import type { ResumeTemplate } from "../types";

const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;
const A4_RATIO = A4_HEIGHT_MM / A4_WIDTH_MM;
const A4_WIDTH_PX = 794;
const A4_HEIGHT_PX = Math.floor(A4_WIDTH_PX * A4_RATIO);
const CAPTURE_SCALE = 2;
const SINGLE_PAGE_MIN_SCALE = 0.62;
const MAX_BREAK_SEARCH_RATIO = 0.15;

interface ExportResumePdfOptions {
  template: ResumeTemplate;
  fileName?: string;
  backgroundColor: string;
}

const buildPdfFileName = (name?: string) => {
  const slug = (name ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug ? `${slug}-resume.pdf` : "resume.pdf";
};

const waitForLayout = async () => {
  if ("fonts" in document) {
    await document.fonts.ready;
  }
  await new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  });
};

const isCleanBreakRow = (
  data: Uint8ClampedArray,
  width: number,
  row: number,
  startX: number,
  endX: number,
) => {
  const rowOffset = row * width * 4;
  for (let x = startX; x < endX; x += 2) {
    const idx = rowOffset + x * 4;
    const r = data[idx] ?? 255;
    const g = data[idx + 1] ?? 255;
    const b = data[idx + 2] ?? 255;
    if (r < 245 || g < 245 || b < 245) {
      return false;
    }
  }
  return true;
};

const findSafeBreakY = (
  ctx: CanvasRenderingContext2D,
  width: number,
  targetY: number,
  minY: number,
  template: ResumeTemplate,
) => {
  const searchStartY = Math.max(
    minY,
    targetY - Math.floor((targetY - minY) * MAX_BREAK_SEARCH_RATIO),
  );
  const scanHeight = targetY - searchStartY;
  if (scanHeight <= 0) return targetY;

  const startX = template === "sidebar" ? Math.floor(width * 0.36) : 0;
  const endX = width;
  const { data } = ctx.getImageData(0, searchStartY, width, scanHeight);

  for (let offset = scanHeight - 1; offset >= 0; offset -= 1) {
    if (isCleanBreakRow(data, width, offset, startX, endX)) {
      return searchStartY + offset;
    }
  }

  return targetY;
};

const createCanvas = (width: number, height: number) => {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
};

const buildPaginatedCanvas = (
  sourceCanvas: HTMLCanvasElement,
  template: ResumeTemplate,
  backgroundColor: string,
) => {
  const pageW = sourceCanvas.width;
  const pageH = Math.floor(pageW * A4_RATIO);
  const fullH = sourceCanvas.height;

  if (fullH <= pageH) {
    const singlePage = createCanvas(pageW, pageH);
    const ctx = singlePage.getContext("2d");
    if (!ctx) return sourceCanvas;
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, pageW, pageH);
    ctx.drawImage(sourceCanvas, 0, 0);
    return singlePage;
  }

  const fitScale = pageH / fullH;
  if (fitScale >= SINGLE_PAGE_MIN_SCALE) {
    const singlePage = createCanvas(pageW, pageH);
    const ctx = singlePage.getContext("2d");
    if (!ctx) return sourceCanvas;
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, pageW, pageH);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    const drawW = Math.round(pageW * fitScale);
    const drawH = pageH;
    const offsetX = Math.round((pageW - drawW) / 2);
    ctx.drawImage(sourceCanvas, 0, 0, pageW, fullH, offsetX, 0, drawW, drawH);
    return singlePage;
  }

  const sourceCtx = sourceCanvas.getContext("2d", { willReadFrequently: true });
  if (!sourceCtx) return sourceCanvas;

  const slices: { startY: number; endY: number }[] = [];
  let cursorY = 0;
  const minSliceHeight = Math.floor(pageH * 0.5);

  while (cursorY < fullH) {
    const maxEndY = cursorY + pageH;
    if (maxEndY >= fullH) {
      slices.push({ startY: cursorY, endY: fullH });
      break;
    }

    const safeEndY = findSafeBreakY(
      sourceCtx,
      pageW,
      maxEndY,
      cursorY + minSliceHeight,
      template,
    );
    slices.push({ startY: cursorY, endY: safeEndY });
    cursorY = safeEndY;
  }

  const combinedCanvas = createCanvas(pageW, slices.length * pageH);
  const ctx = combinedCanvas.getContext("2d");
  if (!ctx) return sourceCanvas;

  ctx.fillStyle = backgroundColor;
  ctx.fillRect(0, 0, combinedCanvas.width, combinedCanvas.height);

  slices.forEach(({ startY, endY }, pageIndex) => {
    const sliceH = endY - startY;
    if (sliceH <= 0) return;
    ctx.drawImage(
      sourceCanvas,
      0,
      startY,
      pageW,
      sliceH,
      0,
      pageIndex * pageH,
      pageW,
      sliceH,
    );
  });

  return combinedCanvas;
};

const prepareExportClone = (
  previewElement: HTMLElement,
  template: ResumeTemplate,
  backgroundColor: string,
) => {
  const clone = previewElement.cloneNode(true) as HTMLElement;
  clone.removeAttribute("id");
  clone.scrollTop = 0;
  clone.scrollLeft = 0;

  clone.style.width = "100%";
  clone.style.maxWidth = "none";
  clone.style.height = "auto";
  clone.style.minHeight = `${A4_HEIGHT_PX}px`;
  clone.style.maxHeight = "none";
  clone.style.overflow = "visible";
  clone.style.overflowX = "visible";
  clone.style.overflowY = "visible";
  clone.style.margin = "0";
  clone.style.padding = template === "sidebar" ? "0" : "34px 40px";
  clone.style.border = "0";
  clone.style.borderRadius = "0";
  clone.style.boxShadow = "none";
  clone.style.boxSizing = "border-box";
  clone.style.backgroundColor = backgroundColor;

  if (template === "sidebar") {
    const sidebarAside = clone.querySelector<HTMLElement>(
      "[data-resume-sidebar]",
    );
    const sidebarLayout = sidebarAside?.parentElement;
    if (sidebarLayout) {
      sidebarLayout.style.minHeight = `${A4_HEIGHT_PX}px`;
      sidebarLayout.style.height = "100%";
    }
  }

  return clone;
};

export const exportResumeToPdf = async (
  previewElement: HTMLElement,
  { template, fileName, backgroundColor }: ExportResumePdfOptions,
) => {
  const host = document.createElement("div");
  host.style.position = "fixed";
  host.style.left = "-10000px";
  host.style.top = "0";
  host.style.width = `${A4_WIDTH_PX}px`;
  host.style.backgroundColor = backgroundColor;
  host.style.pointerEvents = "none";
  host.style.zIndex = "-1";

  const exportClone = prepareExportClone(
    previewElement,
    template,
    backgroundColor,
  );
  host.appendChild(exportClone);
  document.body.appendChild(host);

  try {
    await waitForLayout();

    const { default: html2pdf } = await import("html2pdf.js");
    const pdfFileName = buildPdfFileName(fileName);

    const sourceCanvas = (await html2pdf()
      .set({
        margin: 0,
        filename: pdfFileName,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: {
          backgroundColor,
          scale: CAPTURE_SCALE,
          useCORS: true,
          width: A4_WIDTH_PX,
          windowWidth: A4_WIDTH_PX,
          scrollX: 0,
          scrollY: 0,
        },
        jsPDF: { format: "a4", orientation: "portrait", unit: "mm" },
      })
      .from(exportClone)
      .toCanvas()
      .get("canvas")) as HTMLCanvasElement;

    const finalCanvas = buildPaginatedCanvas(
      sourceCanvas,
      template,
      backgroundColor,
    );

    await html2pdf()
      .set({
        margin: 0,
        filename: pdfFileName,
        image: { type: "jpeg", quality: 0.98 },
        jsPDF: { format: "a4", orientation: "portrait", unit: "mm" },
      })
      .from(finalCanvas)
      .save();
  } finally {
    host.remove();
  }
};
