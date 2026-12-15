"use client";

import { useState } from "react";
import { meetings } from "@/data/meetings";
import styles from "./Dashboard.module.css";

export default function Dashboard() {
  const [selectedMeetingId, setSelectedMeetingId] = useState<number | null>(
    null
  );

  const selectedMeeting =
    meetings.find((m) => m.id === selectedMeetingId) || null;

  return (
    <div className={styles.container}>
      {/* Left Panel: Meeting List */}
      <aside className={styles.sidebar}>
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
                  aria-pressed={isSelected}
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
      <main className={styles.main}>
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
              {selectedMeeting.summary ??
                "No summary available for this meeting."}
            </p>
          </div>
        ) : (
          <div
            style={{ color: "#888", textAlign: "center", marginTop: "4rem" }}
          >
            <p>Select a meeting from the list to view its summary.</p>
          </div>
        )}
      </main>
    </div>
  );
}
