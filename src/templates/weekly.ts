import type { Template } from "./types.ts";

export const weeklyTemplate: Template = {
  name: "weekly",
  description: "Weekly Preview checklist and Big 3 placeholders for the upcoming week",
  tasks: [
    {
      content: "Weekly Preview",
      description: "Complete the Weekly Preview process to plan the upcoming week.",
      project: "Weekly",
      priority: 1,
      labels: ["review"],
      dueString: "next sunday",
      children: [
        {
          content: "Review previous week's Big 3",
          description: "Check completion status of last week's Weekly Big 3 goals.",
        },
        {
          content: "Review upcoming calendar",
          description: "Check calendar for the next 7 days. Note commitments, meetings, and deadlines.",
        },
        {
          content: "Choose Weekly Big 3",
          description:
            "Select 3 outcomes that would make this week a success. These should connect to your quarterly goals.",
          labels: ["weekly_big3"],
        },
        {
          content: "Plan daily Big 3 for Monday",
          description: "Choose 3 tasks for Monday that move your Weekly Big 3 forward.",
        },
        {
          content: "Review Someday/Maybe list",
          description: "Scan your Someday/Maybe project for anything to promote to this week.",
        },
        {
          content: "Process inbox to zero",
          description: "Clarify, organize, or delete every item in your Todoist inbox.",
        },
      ],
    },
    {
      content: "Weekly Big 3 #1: [Define your first weekly goal]",
      description: "Replace this with your first Weekly Big 3 outcome.",
      project: "Weekly",
      labels: ["weekly_big3"],
      priority: 2,
      dueString: "next friday",
    },
    {
      content: "Weekly Big 3 #2: [Define your second weekly goal]",
      description: "Replace this with your second Weekly Big 3 outcome.",
      project: "Weekly",
      labels: ["weekly_big3"],
      priority: 2,
      dueString: "next friday",
    },
    {
      content: "Weekly Big 3 #3: [Define your third weekly goal]",
      description: "Replace this with your third Weekly Big 3 outcome.",
      project: "Weekly",
      labels: ["weekly_big3"],
      priority: 2,
      dueString: "next friday",
    },
  ],
};
