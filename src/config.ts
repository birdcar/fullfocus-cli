export const LABELS = {
  workflow: [
    "big3",
    "weekly_big3",
    "quarterly_big3",
    "delegated",
    "waiting",
    "review",
    "habit",
    "deep_work",
    "shallow",
    "quick_win",
    "achievement",
  ],
  domain: [
    "body",
    "mind",
    "spirit",
    "love",
    "family",
    "community",
    "money",
    "work",
    "hobbies",
  ],
} as const;

export const PROJECTS = [
  "Rituals",
  "Goals",
  "Weekly",
  "Projects",
  "Someday/Maybe",
  "Reference",
] as const;

export type ProjectName = (typeof PROJECTS)[number];

export function getApiToken(): string {
  const token = process.env["TODOIST_API_TOKEN"];
  if (!token) {
    console.error(
      "Error: TODOIST_API_TOKEN not set.\n\n" +
        "Get your token at: Todoist Settings > Integrations > Developer\n" +
        "Then export it:\n\n" +
        "  export TODOIST_API_TOKEN=your_token_here\n",
    );
    process.exit(1);
  }
  return token;
}
