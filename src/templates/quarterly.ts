import type { Template } from "./types.ts";

export const quarterlyTemplate: Template = {
  name: "quarterly",
  description: "Quarterly Preview process with goal review and new quarter setup",
  tasks: [
    {
      content: "Quarterly Preview",
      description:
        "Complete the Quarterly Preview to close the current quarter and plan the next one.",
      project: "Goals",
      priority: 1,
      labels: ["review"],
      children: [
        {
          content: "Step 1: Celebrate wins from the past quarter",
          description:
            "List your accomplishments, milestones, and wins. What are you proud of? What did you achieve? Label completed goals with @achievement.",
          labels: ["achievement"],
        },
        {
          content: "Step 2: Apply the Four Rs to each goal",
          description:
            "For each goal from the past quarter, decide: Rejoice (completed), Revise (adjust and continue), Remove (no longer relevant), or Replace (swap for a new goal).",
        },
        {
          content: "Step 3: Review your Life Domains",
          description:
            "Check in with each of your 9 life domains: body, mind, spirit, love, family, community, money, work, hobbies. Which need attention?",
        },
        {
          content: "Step 4: Set SMARTER goals for next quarter (7-10 goals)",
          description:
            "Create 7-10 goals using the SMARTER framework:\n" +
            "S - Specific\nM - Measurable\nA - Actionable\n" +
            "R - Risky (stretching)\nT - Time-keyed\n" +
            "E - Exciting\nR - Relevant\n\n" +
            "Use `fullfocus template --name goal` to scaffold each goal.",
        },
        {
          content: "Step 5: Select Quarterly Big 3",
          description:
            "From your 7-10 goals, choose the 3 most important. Label them with @quarterly_big3. These are your primary focus.",
          labels: ["quarterly_big3"],
        },
      ],
    },
  ],
};

export const goalTemplate: Template = {
  name: "goal",
  description: "SMARTER goal scaffold with motivations, next steps, and celebration plan",
  tasks: [
    {
      content: "[Goal Name] — Write your SMARTER goal here",
      description:
        "Replace this with a specific, measurable goal.\n\n" +
        "SMARTER Framework:\n" +
        "S - Specific: What exactly will you accomplish?\n" +
        "M - Measurable: How will you know it's done?\n" +
        "A - Actionable: Start with a verb\n" +
        "R - Risky: Does it stretch you?\n" +
        "T - Time-keyed: When is the deadline?\n" +
        "E - Exciting: Does it motivate you?\n" +
        "R - Relevant: Does it connect to your life vision?",
      project: "Goals",
      priority: 2,
      children: [
        {
          content: "Key Motivations",
          description: "Write 2-3 reasons why this goal matters to you. What will achieving it make possible?",
        },
        {
          content: "Next Steps",
          description: "Break this goal into 3-5 concrete next actions you can schedule.",
        },
        {
          content: "Celebration Plan",
          description: "How will you celebrate when you achieve this goal? Make it specific and rewarding.",
        },
      ],
    },
  ],
};
