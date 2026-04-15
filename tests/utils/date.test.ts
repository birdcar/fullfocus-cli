import { describe, test, expect } from "bun:test";
import {
  getCurrentQuarter,
  getNextQuarter,
  getPreviousQuarter,
  parseQuarterString,
  getWeekRange,
  formatDate,
  daysAgo,
  quarterSectionName,
} from "../../src/utils/date.ts";

describe("getCurrentQuarter", () => {
  test("February is Q1", () => {
    const q = getCurrentQuarter(new Date(2026, 1, 15)); // Feb 15
    expect(q.number).toBe(1);
    expect(q.year).toBe(2026);
    expect(q.label).toBe("Q1 2026");
    expect(q.months).toBe("Feb-Apr");
  });

  test("April is Q1", () => {
    const q = getCurrentQuarter(new Date(2026, 3, 30)); // Apr 30
    expect(q.number).toBe(1);
    expect(q.year).toBe(2026);
  });

  test("May is Q2", () => {
    const q = getCurrentQuarter(new Date(2026, 4, 1)); // May 1
    expect(q.number).toBe(2);
    expect(q.label).toBe("Q2 2026");
    expect(q.months).toBe("May-Jul");
  });

  test("July is Q2", () => {
    const q = getCurrentQuarter(new Date(2026, 6, 31)); // Jul 31
    expect(q.number).toBe(2);
  });

  test("August is Q3", () => {
    const q = getCurrentQuarter(new Date(2026, 7, 15)); // Aug 15
    expect(q.number).toBe(3);
    expect(q.label).toBe("Q3 2026");
    expect(q.months).toBe("Aug-Oct");
  });

  test("October is Q3", () => {
    const q = getCurrentQuarter(new Date(2026, 9, 31)); // Oct 31
    expect(q.number).toBe(3);
  });

  test("November is Q4", () => {
    const q = getCurrentQuarter(new Date(2026, 10, 1)); // Nov 1
    expect(q.number).toBe(4);
    expect(q.label).toBe("Q4 2026");
    expect(q.months).toBe("Nov-Jan");
    expect(q.year).toBe(2026);
  });

  test("December is Q4", () => {
    const q = getCurrentQuarter(new Date(2026, 11, 25)); // Dec 25
    expect(q.number).toBe(4);
    expect(q.year).toBe(2026);
  });

  test("January is Q4 of previous year", () => {
    const q = getCurrentQuarter(new Date(2027, 0, 15)); // Jan 15, 2027
    expect(q.number).toBe(4);
    expect(q.year).toBe(2026);
    expect(q.label).toBe("Q4 2026");
  });

  test("Q4 start/end spans year boundary", () => {
    const q = getCurrentQuarter(new Date(2026, 10, 1)); // Nov 2026
    expect(q.start.getFullYear()).toBe(2026);
    expect(q.start.getMonth()).toBe(10); // Nov
    expect(q.end.getFullYear()).toBe(2027);
    expect(q.end.getMonth()).toBe(0); // Jan
  });

  test("Q1 starts Feb 1 and ends Apr 30", () => {
    const q = getCurrentQuarter(new Date(2026, 2, 15)); // Mar 15
    expect(q.start.getMonth()).toBe(1); // Feb
    expect(q.start.getDate()).toBe(1);
    expect(q.end.getMonth()).toBe(3); // Apr
    expect(q.end.getDate()).toBe(30);
  });
});

describe("getNextQuarter", () => {
  test("next after Q1 is Q2", () => {
    const q = getNextQuarter(new Date(2026, 2, 15)); // Mar 15 -> Q1
    expect(q.number).toBe(2);
    expect(q.label).toBe("Q2 2026");
  });

  test("next after Q2 is Q3", () => {
    const q = getNextQuarter(new Date(2026, 5, 15)); // Jun 15 -> Q2
    expect(q.number).toBe(3);
    expect(q.label).toBe("Q3 2026");
  });

  test("next after Q3 is Q4", () => {
    const q = getNextQuarter(new Date(2026, 8, 15)); // Sep 15 -> Q3
    expect(q.number).toBe(4);
    expect(q.label).toBe("Q4 2026");
  });

  test("next after Q4 is Q1 of next year", () => {
    const q = getNextQuarter(new Date(2026, 11, 15)); // Dec 15 -> Q4 2026
    expect(q.number).toBe(1);
    expect(q.label).toBe("Q1 2027");
  });

  test("next after Q4 (January) is Q1 of same year", () => {
    const q = getNextQuarter(new Date(2027, 0, 10)); // Jan 10 -> Q4 2026
    expect(q.number).toBe(1);
    expect(q.label).toBe("Q1 2027");
  });
});

describe("getPreviousQuarter", () => {
  test("previous to Q1 is Q4 of previous year", () => {
    const q = getPreviousQuarter(new Date(2026, 2, 15)); // Mar -> Q1 2026
    expect(q.number).toBe(4);
    expect(q.year).toBe(2025);
    expect(q.label).toBe("Q4 2025");
  });

  test("previous to Q2 is Q1", () => {
    const q = getPreviousQuarter(new Date(2026, 5, 15)); // Jun -> Q2 2026
    expect(q.number).toBe(1);
    expect(q.label).toBe("Q1 2026");
  });

  test("previous to Q3 is Q2", () => {
    const q = getPreviousQuarter(new Date(2026, 8, 15)); // Sep -> Q3 2026
    expect(q.number).toBe(2);
    expect(q.label).toBe("Q2 2026");
  });

  test("previous to Q4 is Q3", () => {
    const q = getPreviousQuarter(new Date(2026, 10, 15)); // Nov -> Q4 2026
    expect(q.number).toBe(3);
    expect(q.label).toBe("Q3 2026");
  });
});

describe("parseQuarterString", () => {
  test("parses Q1-2026", () => {
    const q = parseQuarterString("Q1-2026");
    expect(q.number).toBe(1);
    expect(q.year).toBe(2026);
    expect(q.months).toBe("Feb-Apr");
  });

  test("parses Q4-2026", () => {
    const q = parseQuarterString("Q4-2026");
    expect(q.number).toBe(4);
    expect(q.year).toBe(2026);
    expect(q.months).toBe("Nov-Jan");
    expect(q.end.getFullYear()).toBe(2027);
  });

  test("throws on invalid format", () => {
    expect(() => parseQuarterString("Q5-2026")).toThrow();
    expect(() => parseQuarterString("2026-Q1")).toThrow();
    expect(() => parseQuarterString("Q1 2026")).toThrow();
  });
});

describe("getWeekRange", () => {
  test("returns Monday to Sunday", () => {
    // April 15, 2026 is a Wednesday
    const { start, end } = getWeekRange(new Date(2026, 3, 15));
    expect(start.getDay()).toBe(1); // Monday
    expect(end.getDay()).toBe(0); // Sunday
    expect(start.getDate()).toBe(13); // Mon Apr 13
    expect(end.getDate()).toBe(19); // Sun Apr 19
  });

  test("Monday returns same week", () => {
    const { start } = getWeekRange(new Date(2026, 3, 13)); // Monday Apr 13
    expect(start.getDate()).toBe(13);
  });

  test("Sunday returns current week ending that day", () => {
    const { start, end } = getWeekRange(new Date(2026, 3, 19)); // Sunday Apr 19
    expect(start.getDate()).toBe(13);
    expect(end.getDate()).toBe(19);
  });
});

describe("formatDate", () => {
  test("formats as YYYY-MM-DD", () => {
    expect(formatDate(new Date(2026, 3, 15))).toBe("2026-04-15");
  });
});

describe("daysAgo", () => {
  test("returns date N days in the past", () => {
    const ref = new Date(2026, 3, 15);
    const result = daysAgo(7, ref);
    expect(result.getDate()).toBe(8);
    expect(result.getMonth()).toBe(3); // April
  });
});

describe("quarterSectionName", () => {
  test("formats section name", () => {
    const q = getCurrentQuarter(new Date(2026, 4, 1)); // May -> Q2 2026
    expect(quarterSectionName(q)).toBe("Q2 2026 (May-Jul)");
  });
});
