"use client";

import { useState } from "react";

interface Meeting {
  id: number;
  title: string;
  date: string;
  time: string;
  participants: string[];
}

const meetings: Meeting[] = [
  {
    id: 1,
    title: "Sprint Planning",
    date: "2025-04-01",
    time: "10:00 AM",
    participants: ["Alice", "Bob", "Charlie"],
  },
  {
    id: 2,
    title: "Product Roadmap Review",
    date: "2025-04-02",
    time: "02:00 PM",
    participants: ["David", "Eva"],
  },
  {
    id: 3,
    title: "Client Sync-up",
    date: "2025-04-03",
    time: "11:30 AM",
    participants: ["Frank", "Grace", "Heidi"],
  },
  {
    id: 4,
    title: "Design Review",
    date: "2025-04-04",
    time: "03:00 PM",
    participants: ["Ivan", "Judy"],
  },
  {
    id: 5,
    title: "Retrospective",
    date: "2025-04-05",
    time: "04:30 PM",
    participants: ["Alice", "Bob", "Eva", "Frank"],
  },
];

const mockSummaries: Record<number, string> = {
  1: "Discussed sprint goals, finalized backlog items, and assigned tasks for the upcoming two-week sprint. Team agreed to prioritize the authentication module.",
  2: "Reviewed the Q2 product roadmap, aligned on key milestones, and identified dependencies with the design team. Next steps include stakeholder sign-off.",
  3: "Client raised concerns about delivery timelines. Team committed to a revised schedule and agreed to share a detailed plan by end of week.",
  4: "Walked through new UI mockups for the dashboard feature. Feedback was positive; minor tweaks requested for color contrast and spacing.",
  5: "Team reflected on the previous sprint – celebrated wins in deployment automation and identified blockers around code review turnaround time.",
};

export default function Dashboard() {
  const [selectedMeetingId, setSelectedMeetingId] = useState<number | null>(
    null
  );

  const selectedMeeting =
    meetings.find((m) => m.id === selectedMeetingId) || null;

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Left Panel: Meeting List */}
      <aside
        style={{
          width: "320px",
          borderRight: "1px solid #e0e0e0",
          padding: "1.5rem 1rem",
          overflowY: "auto",
          backgroundColor: "#fafafa",
        }}
      >
        <h2 style={{ marginBottom: "1rem", fontSize: "1.1rem" }}>Meetings</h2>
        <ul
          style={{
            listStyle: "none",
            display: "flex",
            flexDirection: "column",
            gap: "0.5rem",
          }}
        >
          {meetings.map((meeting) => {
            const isSelected = meeting.id === selectedMeetingId;
            return (
              <li key={meeting.id}>
                <button
                  onClick={() => setSelectedMeetingId(meeting.id)}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: "0.75rem 1rem",
                    borderRadius: "8px",
                    border: isSelected
                      ? "1px solid #0070f3"
                      : "1px solid #e0e0e0",
                    backgroundColor: isSelected ? "#e6f0ff" : "#ffffff",
                    cursor: "pointer",
                  }}
                >
                  <div style={{ fontWeight: 600 }}>{meeting.title}</div>
                  <div style={{ fontSize: "0.8rem", color: "#666" }}>
                    {meeting.date} · {meeting.time}
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      {/* Right Panel: Summary */}
      <main style={{ flex: 1, padding: "2rem" }}>
        {selectedMeeting ? (
          <div>
            <h1 style={{ marginBottom: "0.25rem" }}>{selectedMeeting.title}</h1>
            <p style={{ color: "#666", marginBottom: "1rem" }}>
              {selectedMeeting.date} · {selectedMeeting.time}
            </p>
            <p style={{ marginBottom: "1.5rem" }}>
              <strong>Participants:</strong>{" "}
              {selectedMeeting.participants.join(", ")}
            </p>
            <h2 style={{ marginBottom: "0.5rem", fontSize: "1.1rem" }}>
              Summary
            </h2>
            <p style={{ lineHeight: 1.6, color: "#333" }}>
              {mockSummaries[selectedMeeting.id] ??
                "No summary available for this meeting."}
            </p>
          </div>
        ) : (
          <div style={{ color: "#888", textAlign: "center", marginTop: "4rem" }}>
            <p>Select a meeting from the list to view its summary.</p>
          </div>
        )}
      </main>
    </div>
  );
}
