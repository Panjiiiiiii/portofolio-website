// Copy for "Work with me" and "How I run projects", shown inside the Contact section.

// Minutes from midnight in Malang time. Days: 0 = Sunday. The page converts these to the visitor's zone.
export const workingHours = {
  utcOffset: 7 * 60,
  slots: [
    { fromDay: 1, toDay: 5, start: 19 * 60, end: 22 * 60 },
    { fromDay: 6, toDay: 0, start: 9 * 60, end: 15 * 60 },
  ],
};

export const workWithMe = {
  id: "work-with-me",
  title: "Work with me",
  intro: "I help small agencies and businesses ship web projects without hiring full-time.",
  services: [
    {
      name: "White-label development",
      detail: "I build from your designs, under your brand.",
    },
    {
      name: "Custom features and integrations",
      detail:
        "Client portals, dashboards, booking flows, and API connections that no-code tools can't handle.",
    },
    {
      name: "Project management",
      detail: "Scope, timeline, and weekly updates handled for you.",
    },
  ],
  hoursLabel: "HOURS",
  hoursZone: "Malang, Indonesia (UTC+7)",
  localLabel: "YOUR TIME",
  prompt: "Tell me about your project.",
  button: "Email me",
};

export const process = {
  title: "How I run projects",
  steps: [
    {
      name: "Scope first",
      detail: "We agree on what's included, the deadline, and the price before I start.",
    },
    {
      name: "Weekly updates",
      detail: "What's done, what's next, and anything blocking us.",
    },
    {
      name: "Work you can check",
      detail: "A preview link you can open and test before launch.",
    },
    {
      name: "Clean handover",
      detail: "Code, access, and short documentation when we finish.",
    },
  ],
  toolsLabel: "TOOLS",
  tools: "Notion, ClickUp, Jira",
};
