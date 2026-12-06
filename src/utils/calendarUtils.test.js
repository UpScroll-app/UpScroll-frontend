import { describe, expect, it } from "vitest";
import { buildCalendarGrid, toDateStr } from "../utils/calendarUtils";

describe("buildCalendarGrid", () => {
  it("starts on the correct weekday and contains every day of the month", () => {
    // January 2025 starts on a Wednesday (weekday 3)
    const cells = buildCalendarGrid(2025, 1);
    expect(cells[0]).toBeNull();
    expect(cells[3]).toBe(1); // Wed = first day cell
    expect(cells.filter((d) => d !== null)).toEqual(
      Array.from({ length: 31 }, (_, i) => i + 1),
    );
  });

  it("handles 31-day months", () => {
    const cells = buildCalendarGrid(2025, 1);
    expect(cells.filter((d) => d !== null).length).toBe(31);
    expect(cells[cells.length - 1]).toBe(31);
  });

  it("handles 30-day months", () => {
    const cells = buildCalendarGrid(2025, 4); // April
    expect(cells.filter((d) => d !== null).length).toBe(30);
    expect(cells[cells.length - 1]).toBe(30);
  });

  it("handles February in a non-leap year with 28 days", () => {
    const cells = buildCalendarGrid(2025, 2);
    expect(cells.filter((d) => d !== null).length).toBe(28);
    expect(cells[cells.length - 1]).toBe(28);
  });

  it("handles February in a leap year with 29 days", () => {
    const cells = buildCalendarGrid(2024, 2); // 2024 is a leap year
    expect(cells.filter((d) => d !== null).length).toBe(29);
    expect(cells[cells.length - 1]).toBe(29);
  });

  it("handles century non-leap year February with 28 days", () => {
    const cells = buildCalendarGrid(1900, 2); // 1900 is NOT a leap year
    expect(cells.filter((d) => d !== null).length).toBe(28);
  });

  it("returns no leading blanks when a month starts on Sunday", () => {
    const cells = buildCalendarGrid(2025, 2); // Feb 2025 starts on Saturday
    const feb2026 = buildCalendarGrid(2026, 2); // starts on Sunday
    expect(feb2026[0]).toBe(1);
    expect(cells[0]).toBeNull();
  });
});

describe("toDateStr", () => {
  it("zero-pads single-digit months and days", () => {
    expect(toDateStr(2025, 1, 5)).toBe("2025-01-05");
    expect(toDateStr(2025, 9, 9)).toBe("2025-09-09");
  });

  it("keeps two-digit months and days unchanged", () => {
    expect(toDateStr(2025, 12, 25)).toBe("2025-12-25");
  });

  it("handles leap-day formatting", () => {
    expect(toDateStr(2024, 2, 29)).toBe("2024-02-29");
  });
});
