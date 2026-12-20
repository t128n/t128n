import { layout, toSvg } from "./glyphs";

const CELL_MIN = 1;
const CELL_MAX = 64;
const CELL_DEFAULT = 16;

/** Download file name stem: lowercase ASCII words joined by single dashes. */
export function downloadName(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "glyphs"
  );
}

/** Clamp the px-per-cell field to 1–64, rounding; empty or invalid means 16. */
export function cellSize(value: string | number): number {
  const rounded = Math.round(Number(value)) || CELL_DEFAULT;
  return Math.min(CELL_MAX, Math.max(CELL_MIN, rounded));
}

/** Warning text for characters the typeface does not have, in input order. */
export function missingWarning(missing: readonly string[]): string {
  const unique = [...new Set(missing)];
  return unique.length ? `no glyph yet for ${unique.join(" ")}` : "";
}

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

/** Wire the editor's DOM controls to the pure helpers above. */
export function mount(): void {
  const text = $<HTMLInputElement>("glyph-text");
  const color = $<HTMLInputElement>("glyph-color");
  const size = $<HTMLInputElement>("glyph-size");
  const shadow = $<HTMLInputElement>("glyph-shadow");
  const preview = $("glyph-preview");
  const warning = $("glyph-warning");
  const status = $("glyph-status");

  // Start from the page's text color so the preview is readable in either theme.
  // The theme uses oklch(), so let a canvas convert it to sRGB for the hex input.
  const ctx = document.createElement("canvas").getContext("2d");
  if (ctx) {
    ctx.fillStyle = getComputedStyle(document.body).color;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
    color.value = "#" + Array.from([r, g, b], (n) => n!.toString(16).padStart(2, "0")).join("");
  }

  const options = (cell?: number) => ({
    shadow: shadow.checked,
    color: color.value,
    cell,
  });
  const exportSvg = () => toSvg(text.value, options(cellSize(size.value)));

  function render() {
    preview.innerHTML = toSvg(text.value, options());
    const message = missingWarning(layout(text.value).missing);
    warning.hidden = message === "";
    warning.textContent = message;
  }

  function say(message: string) {
    status.textContent = message;
    window.setTimeout(() => {
      if (status.textContent === message) status.textContent = "";
    }, 2000);
  }

  for (const el of [text, color, size, shadow]) el.addEventListener("input", render);

  document.querySelectorAll<HTMLButtonElement>(".glyph-key").forEach((key) =>
    key.addEventListener("click", () => {
      const start = text.selectionStart ?? text.value.length;
      const end = text.selectionEnd ?? start;
      const char = key.dataset.char ?? "";
      text.setRangeText(char, start, end, "end");
      text.focus();
      render();
    }),
  );

  $("glyph-copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(exportSvg());
      say("copied");
    } catch {
      say("copy failed");
    }
  });

  $("glyph-download").addEventListener("click", () => {
    const url = URL.createObjectURL(new Blob([exportSvg()], { type: "image/svg+xml" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${downloadName(text.value)}.svg`;
    a.click();
    URL.revokeObjectURL(url);
    say("downloaded");
  });

  render();
}
