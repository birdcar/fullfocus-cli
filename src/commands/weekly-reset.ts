import { Command, Option } from "clipanion";
import { getClient } from "../client.ts";
import type { Task } from "@doist/todoist-api-typescript";
import {
  heading,
  bullet,
  dryRunPrefix,
  dim,
  green,
  bold,
} from "../utils/format.ts";
import { daysAgo, formatDate } from "../utils/date.ts";

async function getAllTasksWithLabel(label: string): Promise<Task[]> {
  const client = getClient();
  const results: Task[] = [];
  let cursor: string | null = null;
  do {
    const response = await client.getTasks({
      label,
      ...(cursor ? { cursor } : {}),
    });
    results.push(...response.results);
    cursor = response.nextCursor;
  } while (cursor);
  return results;
}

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

export class WeeklyResetCommand extends Command {
  static override paths = [["weekly", "reset"]];
  static override usage = Command.Usage({
    description: "Remove weekly/daily Big 3 labels and generate a completion summary",
    examples: [
      ["Reset this week", "fullfocus weekly reset"],
      ["Preview without changes", "fullfocus weekly reset --dry-run"],
    ],
  });

  dryRun = Option.Boolean("--dry-run", false, {
    description: "Preview changes without mutating Todoist",
  });

  verbose = Option.Boolean("--verbose", false, {
    description: "Show verbose output",
  });

  async execute(): Promise<void> {
    const client = getClient();
    const now = new Date();
    const weekStart = daysAgo(7, now);

    if (this.verbose) {
      this.context.stdout.write(
        dim(`Fetching data for ${formatDate(weekStart)} to ${formatDate(now)}...\n`),
      );
    }

    // Fetch in parallel
    const [weeklyBig3Tasks, big3Tasks, completedTasks] = await Promise.all([
      getAllTasksWithLabel("weekly_big3"),
      getAllTasksWithLabel("big3"),
      fetchCompletedTasks(weekStart, now),
    ]);

    // Summary
    this.context.stdout.write(heading("Weekly Reset Summary"));
    this.context.stdout.write("\n");
    this.context.stdout.write(
      bullet("Period", `${formatDate(weekStart)} to ${formatDate(now)}`) + "\n",
    );
    this.context.stdout.write(
      bullet("Tasks completed this week", completedTasks.length) + "\n",
    );

    // Weekly Big 3 status
    this.context.stdout.write(heading("Weekly Big 3 Status"));
    this.context.stdout.write("\n");
    if (weeklyBig3Tasks.length === 0) {
      this.context.stdout.write(dim("  No tasks with @weekly_big3 label found.\n"));
    } else {
      for (const task of weeklyBig3Tasks) {
        const status = task.checked ? green("completed") : "in progress";
        this.context.stdout.write(`  • ${task.content} — ${status}\n`);
      }
    }

    // Daily Big 3 stragglers
    if (big3Tasks.length > 0) {
      this.context.stdout.write(heading("Daily Big 3 Stragglers"));
      this.context.stdout.write("\n");
      for (const task of big3Tasks) {
        this.context.stdout.write(`  • ${task.content}\n`);
      }
    }

    // Remove labels
    this.context.stdout.write(heading("Label Cleanup"));
    this.context.stdout.write("\n");

    let removedCount = 0;

    for (const task of weeklyBig3Tasks) {
      const newLabels = task.labels.filter((l) => l !== "weekly_big3");
      if (this.dryRun) {
        this.context.stdout.write(
          dryRunPrefix(`Remove @weekly_big3 from "${task.content}"`) + "\n",
        );
      } else {
        await client.updateTask(task.id, { labels: newLabels });
        removedCount++;
        if (this.verbose) {
          this.context.stdout.write(
            dim(`  Removed @weekly_big3 from "${task.content}"\n`),
          );
        }
      }
    }

    for (const task of big3Tasks) {
      const newLabels = task.labels.filter((l) => l !== "big3");
      if (this.dryRun) {
        this.context.stdout.write(
          dryRunPrefix(`Remove @big3 from "${task.content}"`) + "\n",
        );
      } else {
        await client.updateTask(task.id, { labels: newLabels });
        removedCount++;
        if (this.verbose) {
          this.context.stdout.write(
            dim(`  Removed @big3 from "${task.content}"\n`),
          );
        }
      }
    }

    if (this.dryRun) {
      this.context.stdout.write(
        `\n${dim("No changes made (dry run). Would update ")}${bold(String(weeklyBig3Tasks.length + big3Tasks.length))}${dim(" tasks.")}\n`,
      );
    } else {
      this.context.stdout.write(
        `\n${green("✓")} Cleaned up ${bold(String(removedCount))} tasks. Ready for the new week!\n`,
      );
    }

    this.context.stdout.write("\n");
  }
}
