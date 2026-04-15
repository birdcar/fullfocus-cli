const BOLD = "\x1b[1m";
const DIM = "\x1b[2m";
const RESET = "\x1b[0m";
const GREEN = "\x1b[32m";
const YELLOW = "\x1b[33m";
const RED = "\x1b[31m";
const CYAN = "\x1b[36m";

export function bold(s: string): string {
  return `${BOLD}${s}${RESET}`;
}

export function dim(s: string): string {
  return `${DIM}${s}${RESET}`;
}

export function green(s: string): string {
  return `${GREEN}${s}${RESET}`;
}

export function yellow(s: string): string {
  return `${YELLOW}${s}${RESET}`;
}

export function red(s: string): string {
  return `${RED}${s}${RESET}`;
}

export function cyan(s: string): string {
  return `${CYAN}${s}${RESET}`;
}

export function dryRunPrefix(message: string): string {
  return dim(`[dry-run] ${message}`);
}

export function heading(title: string): string {
  return `\n${bold(title)}\n${"─".repeat(title.length)}`;
}

export function bullet(label: string, value: string | number): string {
  return `  ${cyan("•")} ${label}: ${bold(String(value))}`;
}

export function checkmark(label: string, done: boolean): string {
  return done
    ? `  ${green("✓")} ${label}`
    : `  ${red("✗")} ${label}`;
}

export function table(
  headers: string[],
  rows: string[][],
): string {
  const colWidths = headers.map((h, i) =>
    Math.max(h.length, ...rows.map((r) => (r[i] ?? "").length)),
  );

  const sep = colWidths.map((w) => "─".repeat(w + 2)).join("┼");
  const headerRow = headers
    .map((h, i) => ` ${bold(h.padEnd(colWidths[i]!))} `)
    .join("│");
  const dataRows = rows.map((row) =>
    row.map((cell, i) => ` ${cell.padEnd(colWidths[i]!)} `).join("│"),
  );

  return [headerRow, sep, ...dataRows].join("\n");
}

export function progressBar(current: number, total: number, width = 20): string {
  if (total === 0) return dim("[no data]");
  const pct = Math.round((current / total) * 100);
  const filled = Math.round((current / total) * width);
  const bar = "█".repeat(filled) + "░".repeat(width - filled);
  const color = pct >= 80 ? green : pct >= 50 ? yellow : red;
  return `${color(bar)} ${pct}%`;
}

export function markdownHeading(level: number, title: string): string {
  return `${"#".repeat(level)} ${title}`;
}

export function markdownBullet(label: string, value: string | number): string {
  return `- **${label}**: ${value}`;
}

export function markdownTable(headers: string[], rows: string[][]): string {
  const headerLine = `| ${headers.join(" | ")} |`;
  const sepLine = `| ${headers.map(() => "---").join(" | ")} |`;
  const dataLines = rows.map((r) => `| ${r.join(" | ")} |`);
  return [headerLine, sepLine, ...dataLines].join("\n");
}
