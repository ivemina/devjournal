import { describe, expect, it } from "vitest";
import { formatDate } from "./format-date";

describe("formatDate", () => {
  it("formats an ISO timestamp as a UK date", () => {
    expect(formatDate("2026-12-05T12:00:00Z")).toBe("5 December 2026");
  });

  it("uses UTC, so the date does not depend on the machine's time zone", () => {
    expect(formatDate("2026-12-05T23:30:00Z")).toBe("5 December 2026");
  });
});