import { Command, Option } from "clipanion";
import { getClient } from "../client.ts";
import type { Task } from "@doist/todoist-api-typescript";
import { LABELS } from "../config.ts";
import {
  heading,
  bullet,
  progressBar,
  table,
  dim,
  bold,
  markdownHeading,
  markdownBullet,
  markdownTable,
} from "../utils/format.ts";
import {
  daysAgo,
  formatDate,
  getCurrentQuarter,
  getWeekRange,
} from "../utils/date.ts";

async function fetchCompletedTasks(since: Date, until: Date): Promise<Task[]> {
  const client = getClient();
  const results: Task[] = [];
  let cursor: string | null = null;
  do {
    const response = await client.getCompletedTasksByCompletionDate({
      since: since.toISOString(),
      until: until.toISOString(),
      ...(cursor ? { cursor } : {}),
    });
    results.push(...response.items);
    cursor = response.nextCursor;
  } while (cursor);
  return results;
}

function countByLabel(tasks: Task[], labels: readonly string[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const label of labels) {
    counts.set(label, 0);
  }
  for (const task of tasks) {
    for (const label of task.labels) {
      if (counts.has(label)) {
        counts.set(label, (counts.get(label) ?? 0) + 1);
      }
    }
  }
  return counts;
}

function countBig3Days(tasks: Task[]): { daysWithBig3: number; totalDays: number } {
  const dateSet = new Set<string>();
  const big3Dates = new Map<string, number>();

  for (const task of tasks) {
    const completedDate = task.completedAt
      ? formatDate(task.completedAt)
      : null;
    if (completedDate) {
      dateSet.add(completedDate);
      if (task.labels.includes("big3")) {
        big3Dates.set(completedDate, (big3Dates.get(completedDate) ?? 0) + 1);
      }
    }
  }

  let daysWithBig3 = 0;
  for (const [, count] of big3Dates) {
    if (count >= 3) daysWithBig3++;
  }

  return { daysWithBig3, totalDays: dateSet.size };
}

type Period = "weekly" | "quarterly";
type Format = "terminal" | "md";

export class ReviewCommand extends Command {
  static override paths = [["review"]];
  static override usage = Command.Usage({
    description: "Generate a review summary with task completion stats, Big 3 rates, and domain distribution",
    examples: [
      ["Weekly review", "fullfocus review --period weekly"],
      ["Quarterly review", "fullfocus review --period quarterly"],
      ["Output as markdown", "fullfocus review --period weekly --format md"],
    ],
  });

  period = Option.String("--period", {
    description: "Review period: weekly or quarterly",
    required: true,
  });

  format = Option.String("--format", "terminal", {
    description: "Output format: terminal or md",
  });

  verbose = Option.Boolean("--verbose", false, {
    description: "Show verbose output",
  });

  async execute(): Promise<void> {
    const period = this.period as Period;
    const format = this.format as Format;

    if (period !== "weekly" && period !== "quarterly") {
      this.context.stderr.write(
        `Error: --period must be "weekly" or "quarterly", got "${this.period}"\n`,
      );
      process.exitCode = 1;
      return;
    }

    if (format !== "terminal" && format !== "md") {
      this.context.stderr.write(
        `Error: --format must be "terminal" or "md", got "${this.format}"\n`,
      );
      process.exitCode = 1;
      return;
    }

    const now = new Date();
    let since: Date;
    let until: Date;
    let periodLabel: string;

    if (period === "weekly") {
      const week = getWeekRange(now);
      since = daysAgo(7, now);
      until = now;
      periodLabel = `Weekly Review (${formatDate(week.start)} - ${formatDate(week.end)})`;
    } else {
      const q = getCurrentQuarter(now);
      since = q.start;
      until = now;
      periodLabel = `Quarterly Review: ${q.label} (${q.months})`;
    }

    if (this.verbose) {
      this.context.stdout.write(
        dim(`Fetching completed tasks from ${formatDate(since)} to ${formatDate(until)}...\n`),
      );
    }

    const completedTasks = await fetchCompletedTasks(since, until);

    if (completedTasks.length === 0) {
      if (format === "md") {
        this.context.stdout.write(`# ${periodLabel}\n\nNo completed tasks in this period.\n`);
      } else {
        this.context.stdout.write(heading(periodLabel) + "\n");
        this.context.stdout.write(dim("\n  No completed tasks in this period.\n\n"));
      }
      return;
    }

    // Calculate metrics
    const domainCounts = countByLabel(completedTasks, LABELS.domain);
    const workflowCounts = countByLabel(completedTasks, LABELS.workflow);
    const { daysWithBig3, totalDays } = countBig3Days(completedTasks);
    const weeklyBig3Count = workflowCounts.get("weekly_big3") ?? 0;
    const habitCount = workflowCounts.get("habit") ?? 0;

    if (format === "md") {
      this.renderMarkdown(
        periodLabel,
        completedTasks.length,
        daysWithBig3,
        totalDays,
        weeklyBig3Count,
        habitCount,
        domainCounts,
      );
    } else {
      this.renderTerminal(
        periodLabel,
        completedTasks.length,
        daysWithBig3,
        totalDays,
        weeklyBig3Count,
        habitCount,
        domainCounts,
      );
    }
  }

  private renderTerminal(
    periodLabel: string,
    totalCompleted: number,
    daysWithBig3: number,
    totalDays: number,
    weeklyBig3Count: number,
    habitCount: number,
    domainCounts: Map<string, number>,
  ): void {
    this.context.stdout.write(heading(periodLabel) + "\n");

    this.context.stdout.write("\n" + bold("Overview") + "\n");
    this.context.stdout.write(bullet("Tasks completed", totalCompleted) + "\n");
    this.context.stdout.write(
      bullet("Active days", totalDays) + "\n",
    );

    this.context.stdout.write("\n" + bold("Big 3 Performance") + "\n");
    this.context.stdout.write(
      bullet("Days with full Big 3", `${daysWithBig3}/${totalDays}`) +
        " " +
        progressBar(daysWithBig3, totalDays) +
        "\n",
    );
    this.context.stdout.write(
      bullet("Weekly Big 3 completed", weeklyBig3Count) + "\n",
    );

    this.context.stdout.write("\n" + bold("Rituals") + "\n");
    this.context.stdout.write(
      bullet("Habit tasks completed", habitCount) + "\n",
    );

    this.context.stdout.write("\n" + bold("Domain Distribution") + "\n");
    const domainRows: string[][] = [];
    for (const [domain, count] of domainCounts) {
      if (count > 0) {
        domainRows.push([domain, String(count), progressBar(count, totalCompleted, 15)]);
      }
    }
    if (domainRows.length > 0) {
      this.context.stdout.write(
        table(["Domain", "Tasks", "Share"], domainRows) + "\n",
      );
    } else {
      this.context.stdout.write(
        dim("  No domain labels found on completed tasks.\n"),
      );
    }

    this.context.stdout.write("\n");
  }

  private renderMarkdown(
    periodLabel: string,
    totalCompleted: number,
    daysWithBig3: number,
    totalDays: number,
    weeklyBig3Count: number,
    habitCount: number,
    domainCounts: Map<string, number>,
  ): void {
    const lines: string[] = [];
    lines.push(markdownHeading(1, periodLabel));
    lines.push("");

    lines.push(markdownHeading(2, "Overview"));
    lines.push(markdownBullet("Tasks completed", totalCompleted));
    lines.push(markdownBullet("Active days", totalDays));
    lines.push("");

    lines.push(markdownHeading(2, "Big 3 Performance"));
    const pct = totalDays > 0 ? Math.round((daysWithBig3 / totalDays) * 100) : 0;
    lines.push(
      markdownBullet("Days with full Big 3", `${daysWithBig3}/${totalDays} (${pct}%)`),
    );
    lines.push(markdownBullet("Weekly Big 3 completed", weeklyBig3Count));
    lines.push("");

    lines.push(markdownHeading(2, "Rituals"));
    lines.push(markdownBullet("Habit tasks completed", habitCount));
    lines.push("");

    lines.push(markdownHeading(2, "Domain Distribution"));
    const domainRows: string[][] = [];
    for (const [domain, count] of domainCounts) {
      if (count > 0) {
        const share = totalCompleted > 0 ? Math.round((count / totalCompleted) * 100) : 0;
        domainRows.push([domain, String(count), `${share}%`]);
      }
    }
    if (domainRows.length > 0) {
      lines.push(markdownTable(["Domain", "Tasks", "Share"], domainRows));
    } else {
      lines.push("_No domain labels found on completed tasks._");
    }
    lines.push("");

    this.context.stdout.write(lines.join("\n") + "\n");
  }
}
