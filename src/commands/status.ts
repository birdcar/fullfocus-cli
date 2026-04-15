import { Command, Option } from "clipanion";
import { getClient } from "../client.ts";
import type { Task } from "@doist/todoist-api-typescript";
import {
  heading,
  bullet,
  checkmark,
  bold,
  yellow,
  red,
  dim,
} from "../utils/format.ts";
import { getWeekRange, formatDate } from "../utils/date.ts";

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

export class StatusCommand extends Command {
  static override paths = [["status"]];
  static override usage = Command.Usage({
    description: "Show current Full Focus system status dashboard",
    examples: [["Show status", "fullfocus status"]],
  });

  verbose = Option.Boolean("--verbose", false, {
    description: "Show verbose output",
  });

  async execute(): Promise<void> {
    const client = getClient();

    if (this.verbose) {
      this.context.stdout.write(dim("Fetching system status...\n"));
    }

    // Fetch all data in parallel
    const [quarterlyBig3, weeklyBig3, big3Tasks, allTasks] = await Promise.all([
      getAllTasksWithLabel("quarterly_big3"),
      getAllTasksWithLabel("weekly_big3"),
      getAllTasksWithLabel("big3"),
      client.getTasks({}),
    ]);

    // Find overdue tasks
    const today = formatDate(new Date());
    const overdueTasks = allTasks.results.filter((t) => {
      if (!t.due) return false;
      const dueDate = t.due.date;
      return dueDate < today && !t.due.isRecurring;
    });

    // Active Goals (quarterly_big3)
    this.context.stdout.write(heading("Active Goals (Quarterly Big 3)"));
    this.context.stdout.write("\n");
    if (quarterlyBig3.length === 0) {
      this.context.stdout.write(
        dim("  No active quarterly goals. Run: fullfocus template --name quarterly\n"),
      );
    } else {
      for (const goal of quarterlyBig3) {
        this.context.stdout.write(bullet(goal.content, goal.due?.string ?? "no due date") + "\n");
      }
    }

    // Weekly Big 3
    const { start, end } = getWeekRange();
    this.context.stdout.write(heading(`Weekly Big 3 (${formatDate(start)} - ${formatDate(end)})`));
    this.context.stdout.write("\n");
    if (weeklyBig3.length === 0) {
      this.context.stdout.write(
        dim("  No weekly Big 3 set. Run: fullfocus template --name weekly\n"),
      );
    } else {
      for (const task of weeklyBig3) {
        const done = task.checked;
        this.context.stdout.write(checkmark(task.content, done) + "\n");
      }
    }

    // Today's Big 3
    this.context.stdout.write(heading("Today's Big 3"));
    this.context.stdout.write("\n");
    const todayBig3 = big3Tasks.filter((t) => {
      if (!t.due) return false;
      return t.due.date === today;
    });
    if (todayBig3.length === 0 && big3Tasks.length === 0) {
      this.context.stdout.write(
        dim("  No daily Big 3 tagged. Add @big3 label to your top 3 tasks for today.\n"),
      );
    } else if (todayBig3.length === 0) {
      this.context.stdout.write(
        dim("  No Big 3 due today. You have ") +
          bold(String(big3Tasks.length)) +
          dim(" Big 3 tasks on other days.\n"),
      );
    } else {
      for (const task of todayBig3) {
        this.context.stdout.write(checkmark(task.content, task.checked) + "\n");
      }
    }

    // Overdue
    this.context.stdout.write(heading("Overdue Tasks"));
    this.context.stdout.write("\n");
    if (overdueTasks.length === 0) {
      this.context.stdout.write("  " + bold("0") + " overdue tasks. Great job!\n");
    } else {
      this.context.stdout.write(
        "  " + red(bold(String(overdueTasks.length))) + " overdue tasks:\n",
      );
      const shown = overdueTasks.slice(0, 10);
      for (const task of shown) {
        this.context.stdout.write(
          `  ${yellow("!")} ${task.content} ${dim(`(due ${task.due!.date})`)}\n`,
        );
      }
      if (overdueTasks.length > 10) {
        this.context.stdout.write(
          dim(`  ... and ${overdueTasks.length - 10} more\n`),
        );
      }
    }

    this.context.stdout.write("\n");
  }
}
