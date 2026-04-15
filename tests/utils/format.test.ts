import { describe, test, expect } from "bun:test";
import {
  bold,
  dim,
  green,
  dryRunPrefix,
  heading,
  bullet,
  table,
  progressBar,
  markdownHeading,
  markdownBullet,
  markdownTable,
} from "../../src/utils/format.ts";

describe("ANSI formatting", () => {
  test("bold wraps with escape codes", () => {
    const result = bold("test");
    expect(result).toContain("test");
    expect(result).toContain("\x1b[1m");
    expect(result).toContain("\x1b[0m");
  });

  test("dim wraps with escape codes", () => {
    const result = dim("test");
    expect(result).toContain("\x1b[2m");
  });

  test("green wraps with escape codes", () => {
    const result = green("test");
    expect(result).toContain("\x1b[32m");
  });
});

describe("dryRunPrefix", () => {
  test("prefixes with [dry-run]", () => {
    const result = dryRunPrefix("do something");
    expect(result).toContain("[dry-run]");
    expect(result).toContain("do something");
  });
});

describe("heading", () => {
  test("creates underlined heading", () => {
    const result = heading("Test");
    expect(result).toContain("Test");
    expect(result).toContain("────");
  });
});

describe("bullet", () => {
  test("formats label-value pair", () => {
    const result = bullet("Count", 42);
    expect(result).toContain("Count");
    expect(result).toContain("42");
  });
});

describe("table", () => {
  test("formats headers and rows", () => {
    const result = table(["Name", "Value"], [["foo", "1"], ["bar", "2"]]);
    expect(result).toContain("Name");
    expect(result).toContain("Value");
    expect(result).toContain("foo");
    expect(result).toContain("bar");
    expect(result).toContain("│");
  });
});

describe("progressBar", () => {
  test("shows 100% for full", () => {
    const result = progressBar(10, 10);
    expect(result).toContain("100%");
  });

  test("shows 0% for zero", () => {
    const result = progressBar(0, 10);
    expect(result).toContain("0%");
  });

  test("handles zero total", () => {
    const result = progressBar(0, 0);
    expect(result).toContain("no data");
  });
});

describe("markdown helpers", () => {
  test("markdownHeading", () => {
    expect(markdownHeading(1, "Title")).toBe("# Title");
    expect(markdownHeading(2, "Sub")).toBe("## Sub");
  });

  test("markdownBullet", () => {
    expect(markdownBullet("Key", 42)).toBe("- **Key**: 42");
  });

  test("markdownTable", () => {
    const result = markdownTable(["A", "B"], [["1", "2"]]);
    expect(result).toContain("| A | B |");
    expect(result).toContain("| --- | --- |");
    expect(result).toContain("| 1 | 2 |");
  });
});
