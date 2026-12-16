export interface Meeting {
  id: number;
  title: string;
  date: string;
  time: string;
  participants: string[];
  summary: string;
}

// Mock data for the dashboard prototype. Replace with a real API/service
// call (e.g. via fetch or React Query) before this is used in production.
export const meetings: Meeting[] = [
  {
    id: 1,
    title: "Sprint Planning",
    date: "2025-04-01",
    time: "10:00 AM",
    participants: ["Alice", "Bob", "Charlie"],
    summary:
      "Discussed sprint goals, finalized backlog items, and assigned tasks for the upcoming two-week sprint. Team agreed to prioritize the authentication module.",
  },
  {
    id: 2,
    title: "Product Roadmap Review",
    date: "2025-04-02",
    time: "02:00 PM",
    participants: ["David", "Eva"],
    summary:
      "Reviewed the Q2 product roadmap, aligned on key milestones, and identified dependencies with the design team. Next steps include stakeholder sign-off.",
  },
  {
    id: 3,
    title: "Client Sync-up",
    date: "2025-04-03",
    time: "11:30 AM",
    participants: ["Frank", "Grace", "Heidi"],
    summary:
      "Client raised concerns about delivery timelines. Team committed to a revised schedule and agreed to share a detailed plan by end of week.",
  },
  {
    id: 4,
    title: "Design Review",
    date: "2025-04-04",
    time: "03:00 PM",
    participants: ["Ivan", "Judy"],
    summary:
      "Walked through new UI mockups for the dashboard feature. Feedback was positive; minor tweaks requested for color contrast and spacing.",
  },
  {
    id: 5,
    title: "Retrospective",
    date: "2025-04-05",
    time: "04:30 PM",
    participants: ["Alice", "Bob", "Eva", "Frank"],
    summary:
      "Team reflected on the previous sprint – celebrated wins in deployment automation and identified blockers around code review turnaround time.",
  },
  {
    id: 6,
    title: "Backlog Grooming",
    date: "2025-04-06",
    time: "01:00 PM",
    participants: ["Charlie", "David", "Heidi"],
    summary:
      "Reviewed and refined upcoming backlog items, clarified acceptance criteria, and re-prioritized tasks ahead of the next sprint planning session.",
  },
];
