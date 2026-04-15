import type { ProjectName } from "../config.ts";

export interface TaskTemplate {
  content: string;
  description?: string;
  project: ProjectName;
  section?: string;
  priority?: 1 | 2 | 3 | 4;
  labels?: string[];
  dueString?: string;
  children?: Omit<TaskTemplate, "project" | "section">[];
}

export interface Template {
  name: string;
  description: string;
  tasks: TaskTemplate[];
}
