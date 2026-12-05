import { describe, expect, it } from "bun:test";
import { lastUpdateDate } from "./humans";

describe("lastUpdateDate", () => {
  it("prefers the last commit date", () => {
    expect(lastUpdateDate(() => "2026-12-05", { SOURCE_DATE_EPOCH: "1796428800" })).toBe(
      "2026-12-05",
    );
  });

  it("falls back to SOURCE_DATE_EPOCH without git history", () => {
    expect(lastUpdateDate(() => "", { SOURCE_DATE_EPOCH: "1796428800" })).toBe("2026-12-05");
  });

  it("falls back to SOURCE_DATE_EPOCH when git fails", () => {
    expect(
      lastUpdateDate(
        () => {
          throw new Error("git not found");
        },
        { SOURCE_DATE_EPOCH: "1796428800" },
      ),
    ).toBe("2026-12-05");
  });

  it("returns a deterministic placeholder without a date source", () => {
    expect(lastUpdateDate(() => "", {})).toBe("unknown");
    expect(lastUpdateDate(() => "", { SOURCE_DATE_EPOCH: "not-a-number" })).toBe("unknown");
  });
});
