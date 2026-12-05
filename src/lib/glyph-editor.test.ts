import { describe, expect, it } from "bun:test";
import { cellSize, downloadName, missingWarning } from "./glyph-editor";

describe("downloadName", () => {
  it("keeps plain lowercase text", () => {
    expect(downloadName("t128n")).toBe("t128n");
    expect(downloadName("128")).toBe("128");
  });

  it("turns punctuation and whitespace into single dashes", () => {
    expect(downloadName("Hello World!")).toBe("hello-world");
    expect(downloadName("a/b_c.d")).toBe("a-b-c-d");
  });

  it("strips leading and trailing dashes", () => {
    expect(downloadName("--hello--")).toBe("hello");
    expect(downloadName("!!!hello!!!")).toBe("hello");
  });

  it("falls back to glyphs when nothing survives", () => {
    expect(downloadName("")).toBe("glyphs");
    expect(downloadName("   ")).toBe("glyphs");
    expect(downloadName("!!!")).toBe("glyphs");
    expect(downloadName("日本語")).toBe("glyphs");
  });

  it("drops characters outside a-z0-9", () => {
    expect(downloadName("café")).toBe("caf");
    expect(downloadName("Über")).toBe("ber");
  });
});

describe("cellSize", () => {
  it("clamps to 1–64", () => {
    expect(cellSize("1")).toBe(1);
    expect(cellSize("64")).toBe(64);
    expect(cellSize("0")).toBe(16);
    expect(cellSize("65")).toBe(64);
    expect(cellSize(-3)).toBe(1);
    expect(cellSize(100)).toBe(64);
  });

  it("rounds decimals", () => {
    expect(cellSize("2.4")).toBe(2);
    expect(cellSize("2.6")).toBe(3);
    expect(cellSize("63.6")).toBe(64);
    expect(cellSize("0.6")).toBe(1);
  });

  it("falls back to 16 for empty or invalid values", () => {
    expect(cellSize("")).toBe(16);
    expect(cellSize("abc")).toBe(16);
    expect(cellSize(Number.NaN)).toBe(16);
  });
});

describe("missingWarning", () => {
  it("stays empty when every character has a glyph", () => {
    expect(missingWarning([])).toBe("");
  });

  it("names missing characters in input order", () => {
    expect(missingWarning(["€"])).toBe("no glyph yet for €");
    expect(missingWarning(["€", "→", "€"])).toBe("no glyph yet for € →");
  });
});
