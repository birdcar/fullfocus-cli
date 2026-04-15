import { Command, Option } from "clipanion";
import { getClient } from "../client.ts";
import type { Task, Section } from "@doist/todoist-api-typescript";
import {
  heading,
  bullet,
  dryRunPrefix,
  dim,
  green,
  bold,
  yellow,
  checkmark,
} from "../utils/format.ts";
import {
  getNextQuarter,
  getPreviousQuarter,
  parseQuarterString,
  quarterSectionName,
} from "../utils/date.ts";
import { quarterlyTemplate } from "../templates/quarterly.ts";
import type { ProjectName } from "../config.ts";

async function findProjectByName(name: ProjectName): Promise<string | undefined> {
  const client = getClient();
  const response = await client.searchProjects({ query: name });
  const match = response.results.find((p) => p.name === name);
  return match?.id;
}

async function getAllSections(projectId: string): Promise<Section[]> {
  const client = getClient();
  const results: Section[] = [];
  let cursor: string | null = null;
  do {
    const response = await client.getSections({
      projectId,
      ...(cursor ? { cursor } : {}),
    });
    results.push(...response.results);
    cursor = response.nextCursor;
  } while (cursor);
  return results;
}

async function getTasksInSection(sectionId: string): Promise<Task[]> {
  const client = getClient();
  const results: Task[] = [];
  let cursor: string | null = null;
  do {
    const response = await client.getTasks({
      sectionId,
      ...(cursor ? { cursor } : {}),
    });
    results.push(...response.results);
    cursor = response.nextCursor;
  } while (cursor);
  return results;
}

export class QuarterlySetupCommand extends Command {
  static override paths = [["quarterly", "setup"]];
  static override usage = Command.Usage({
    description: "Create a new quarter section in Goals, archive previous quarter, create Quarterly Preview tasks",
    examples: [
      ["Auto-detect next quarter", "fullfocus quarterly setup"],
      ["Set up Q3 2026", "fullfocus quarterly setup --quarter Q3-2026"],
      ["Preview without changes", "fullfocus quarterly setup --dry-run"],
    ],
  });

  quarter = Option.String("--quarter", {
    description: "Quarter to set up (e.g. Q3-2026). Defaults to next quarter.",
    required: false,
  });

  dryRun = Option.Boolean("--dry-run", false, {
    description: "Preview changes without mutating Todoist",
  });

  verbose = Option.Boolean("--verbose", false, {
    description: "Show verbose output",
  });

  async execute(): Promise<void> {
    const client = getClient();

    // Determine which quarter to set up
    const targetQuarter = this.quarter
      ? parseQuarterString(this.quarter)
      : getNextQuarter();

    const prevQuarter = getPreviousQuarter(targetQuarter.start);
    const sectionName = quarterSectionName(targetQuarter);
    const prevSectionName = quarterSectionName(prevQuarter);

    this.context.stdout.write(heading(`Quarterly Setup: ${sectionName}`));
    this.context.stdout.write("\n");

    // Find the Goals project
    const goalsProjectId = await findProjectByName("Goals");
    if (!goalsProjectId) {
      this.context.stderr.write(
        "Error: Goals project not found in Todoist.\n" +
          "Make sure your Full Focus system is configured (Phase 1).\n",
      );
      process.exitCode = 1;
      return;
    }

    if (this.verbose) {
      this.context.stdout.write(dim(`Goals project ID: ${goalsProjectId}\n`));
    }

    // Check existing sections
    const sections = await getAllSections(goalsProjectId);
    const existingSection = sections.find((s) => s.name === sectionName);

    if (existingSection) {
      this.context.stdout.write(
        yellow(`Section "${sectionName}" already exists. Skipping creation.\n`),
      );
    } else if (this.dryRun) {
      this.context.stdout.write(
        dryRunPrefix(`Create section "${sectionName}" in Goals project`) + "\n",
      );
    } else {
      await client.addSection({ name: sectionName, projectId: goalsProjectId });
      this.context.stdout.write(
        green("✓") + ` Created section "${bold(sectionName)}" in Goals\n`,
      );
    }

    // Report on previous quarter's goals
    const prevSection = sections.find((s) => s.name === prevSectionName);
    if (prevSection) {
      this.context.stdout.write(heading(`Previous Quarter: ${prevSectionName}`));
      this.context.stdout.write("\n");

      const prevTasks = await getTasksInSection(prevSection.id);
      if (prevTasks.length === 0) {
        this.context.stdout.write(dim("  No goals found in previous quarter.\n"));
      } else {
        for (const task of prevTasks) {
          this.context.stdout.write(checkmark(task.content, task.checked) + "\n");
        }
        this.context.stdout.write(
          "\n" +
            dim(
              "  Apply the Four Rs to each goal above:\n" +
                "  Rejoice (completed) | Revise | Remove | Replace\n",
            ),
        );
      }

      // Archive previous quarter section
      if (this.dryRun) {
        this.context.stdout.write(
          dryRunPrefix(`Archive section "${prevSectionName}"`) + "\n",
        );
      } else {
        await client.archiveSection(prevSection.id);
        this.context.stdout.write(
          green("✓") + ` Archived section "${bold(prevSectionName)}"\n`,
        );
      }
    } else {
      this.context.stdout.write(
        dim(`\n  No previous quarter section "${prevSectionName}" found.\n`),
      );
    }

    // Create Quarterly Preview tasks from template
    this.context.stdout.write(heading("Quarterly Preview Tasks"));
    this.context.stdout.write("\n");

    for (const taskDef of quarterlyTemplate.tasks) {
      if (this.dryRun) {
        this.context.stdout.write(
          dryRunPrefix(`Create task: "${taskDef.content}"`) + "\n",
        );
        if (taskDef.children) {
          for (const child of taskDef.children) {
            this.context.stdout.write(
              dryRunPrefix(`  Create subtask: "${child.content}"`) + "\n",
            );
          }
        }
      } else {
        const parentTask = await client.addTask({
          content: taskDef.content,
          description: taskDef.description,
          projectId: goalsProjectId,
          priority: taskDef.priority,
          labels: taskDef.labels,
        });

        this.context.stdout.write(
          green("✓") + ` Created: ${bold(taskDef.content)}\n`,
        );

        if (taskDef.children) {
          for (const child of taskDef.children) {
            await client.addTask({
              content: child.content,
              description: child.description,
              parentId: parentTask.id,
              labels: child.labels,
            });
            if (this.verbose) {
              this.context.stdout.write(dim(`  Created subtask: ${child.content}\n`));
            }
          }
        }
      }
    }

    // Summary
    this.context.stdout.write("\n");
    if (this.dryRun) {
      this.context.stdout.write(
        dim("No changes made (dry run).\n"),
      );
    } else {
      this.context.stdout.write(heading("Next Steps"));
      this.context.stdout.write("\n");
      this.context.stdout.write(
        bullet("1", "Complete the Quarterly Preview tasks in Goals") + "\n",
      );
      this.context.stdout.write(
        bullet("2", "Create 7-10 SMARTER goals: fullfocus template --name goal") + "\n",
      );
      this.context.stdout.write(
        bullet("3", "Tag your top 3 goals with @quarterly_big3") + "\n",
      );
      this.context.stdout.write(
        bullet("4", "Set up your first week: fullfocus template --name weekly") + "\n",
      );
    }

    this.context.stdout.write("\n");
  }
}
