import type { Template } from "./types.ts";

export const ritualRefreshTemplate: Template = {
  name: "ritual-refresh",
  description: "One-time checklist for reviewing and updating your daily rituals",
  tasks: [
    {
      content: "Ritual Refresh",
      description: "Review and update your four daily rituals to keep them fresh and effective.",
      project: "Rituals",
      priority: 2,
      children: [
        {
          content: "Review Morning Ritual",
          description:
            "Check your morning ritual tasks. Are they still serving you?\n" +
            "Consider: wake time, exercise, journaling, planning, reading.\n" +
            "Update any items that feel stale or add new ones.",
        },
        {
          content: "Review Workday Startup Ritual",
          description:
            "Check your workday startup tasks.\n" +
            "Consider: Daily Big 3 selection, email triage, calendar review, focus blocks.\n" +
            "Ensure you're setting up each workday for success.",
        },
        {
          content: "Review Workday Shutdown Ritual",
          description:
            "Check your workday shutdown tasks.\n" +
            "Consider: inbox zero, task review, tomorrow prep, workspace cleanup.\n" +
            "A clean shutdown protects your evening.",
        },
        {
          content: "Review Evening Ritual",
          description:
            "Check your evening ritual tasks.\n" +
            "Consider: device curfew, reading, gratitude, reflection, sleep prep.\n" +
            "Good evenings create good mornings.",
        },
        {
          content: "Verify ritual recurrence patterns",
          description: "Check that all ritual tasks have correct recurring schedules (every day, every weekday, etc.).",
        },
        {
          content: "Update ritual labels",
          description: "Ensure all ritual tasks have the @habit label for tracking.",
          labels: ["habit"],
        },
      ],
    },
  ],
};
