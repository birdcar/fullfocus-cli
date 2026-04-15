import { Command, Option } from "clipanion";
import { getClient } from "../client.ts";
import type { Template, TaskTemplate } from "../templates/types.ts";
import { weeklyTemplate } from "../templates/weekly.ts";
import { quarterlyTemplate, goalTemplate } from "../templates/quarterly.ts";
import { ritualRefreshTemplate } from "../templates/ritual.ts";
import {
  heading,
  bullet,
  dryRunPrefix,
  dim,
  green,
  bold,
  table,
} from "../utils/format.ts";
import type { ProjectName } from "../config.ts";

const ALL_TEMPLATES: Template[] = [
  weeklyTemplate,
  quarterlyTemplate,
  goalTemplate,
  ritualRefreshTemplate,
];

async function findProjectByName(name: ProjectName): Promise<string | undefined> {
  const client = getClient();
  const response = await client.searchProjects({ query: name });
  const match = response.results.find((p) => p.name === name);
  return match?.id;
}

async function findOrCreateSection(
  projectId: string,
  sectionName: string,
): Promise<string> {
  const client = getClient();
  let cursor: string | null = null;
  do {
    const response = await client.getSections({
      projectId,
      ...(cursor ? { cursor } : {}),
    });
    const match = response.results.find((s) => s.name === sectionName);
    if (match) return match.id;
    cursor = response.nextCursor;
  } while (cursor);

  const section = await client.addSection({ name: sectionName, projectId });
  return section.id;
}

export class TemplateCommand extends Command {
  static override paths = [["template"]];
  static override usage = Command.Usage({
    description: "Create tasks from a pre-defined template (weekly, quarterly, goal, ritual-refresh)",
    examples: [
      ["List available templates", "fullfocus template --list"],
      ["Create weekly tasks", "fullfocus template --name weekly"],
      ["Preview quarterly template", "fullfocus template --name quarterly --dry-run"],
    ],
  });

  name = Option.String("--name", {
    description: "Template name to instantiate",
    required: false,
  });

  list = Option.Boolean("--list", false, {
    description: "List all available templates",
  });

  dryRun = Option.Boolean("--dry-run", false, {
    description: "Preview changes without mutating Todoist",
  });

  verbose = Option.Boolean("--verbose", false, {
    description: "Show verbose output",
  });

  async execute(): Promise<void> {
    if (this.list) {
      this.listTemplates();
      return;
    }

    if (!this.name) {
      this.context.stderr.write(
        "Error: specify --name <template> or --list to see available templates.\n",
      );
      process.exitCode = 1;
      return;
    }

    const template = ALL_TEMPLATES.find((t) => t.name === this.name);
    if (!template) {
      this.context.stderr.write(
        `Error: unknown template "${this.name}".\n` +
          `Available: ${ALL_TEMPLATES.map((t) => t.name).join(", ")}\n`,
      );
      process.exitCode = 1;
      return;
    }

    await this.instantiate(template);
  }

  private listTemplates(): void {
    this.context.stdout.write(heading("Available Templates") + "\n\n");
    this.context.stdout.write(
      table(
        ["Name", "Description"],
        ALL_TEMPLATES.map((t) => [t.name, t.description]),
      ) + "\n\n",
    );
  }

  private async instantiate(template: Template): Promise<void> {
    const client = getClient();

    this.context.stdout.write(heading(`Template: ${template.name}`) + "\n");
    this.context.stdout.write(dim(`  ${template.description}`) + "\n\n");

    let createdCount = 0;

    for (const taskDef of template.tasks) {
      createdCount += await this.createTask(client, taskDef);
    }

    if (this.dryRun) {
      this.context.stdout.write(
        `\n${dim("No changes made (dry run). Would create ")}${bold(String(createdCount))}${dim(" tasks.")}\n\n`,
      );
    } else {
      this.context.stdout.write(
        `\n${green("✓")} Created ${bold(String(createdCount))} tasks from "${template.name}" template.\n\n`,
      );
    }
  }

  private async createTask(
    client: ReturnType<typeof getClient>,
    taskDef: TaskTemplate,
    parentId?: string,
  ): Promise<number> {
    let count = 0;

    if (this.dryRun) {
      const indent = parentId ? "    " : "  ";
      this.context.stdout.write(
        dryRunPrefix(`${indent}Create: "${taskDef.content}"`) + "\n",
      );
      count = 1;

      if (taskDef.children) {
        for (const child of taskDef.children) {
          count += await this.createTask(
            client,
            { ...child, project: taskDef.project } as TaskTemplate,
            "dry-run-parent",
          );
        }
      }
      return count;
    }

    // Resolve project and section
    let projectId: string | undefined;
    let sectionId: string | undefined;

    if (!parentId) {
      projectId = await findProjectByName(taskDef.project);
      if (!projectId) {
        this.context.stderr.write(
          `Warning: Project "${taskDef.project}" not found. Creating task in inbox.\n`,
        );
      }

      if (taskDef.section && projectId) {
        sectionId = await findOrCreateSection(projectId, taskDef.section);
      }
    }

    const task = await client.addTask({
      content: taskDef.content,
      description: taskDef.description,
      projectId: parentId ? undefined : projectId,
      sectionId: parentId ? undefined : sectionId,
      parentId,
      priority: taskDef.priority,
      labels: taskDef.labels,
      dueString: taskDef.dueString,
    });

    count = 1;

    if (this.verbose) {
      this.context.stdout.write(dim(`  Created: ${taskDef.content}\n`));
    } else {
      this.context.stdout.write(bullet("Created", taskDef.content) + "\n");
    }

    if (taskDef.children) {
      for (const child of taskDef.children) {
        count += await this.createTask(
          client,
          { ...child, project: taskDef.project } as TaskTemplate,
          task.id,
        );
      }
    }

    return count;
  }
}
