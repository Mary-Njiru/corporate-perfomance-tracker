// BragDocTab — dark cards for all completed tasks, formatted for review conversations.

import BragCard from "./BragCard.jsx";

const S = {
  alert: {
    background: "#fff8e6",
    border: "1px solid #f5d78e",
    borderRadius: 4,
    padding: "10px 16px",
    marginBottom: 20,
    display: "flex",
    gap: 10,
    alignItems: "center",
  },
  alertText: {
    fontFamily: "'Open Sans', sans-serif",
    fontSize: 13,
    color: "#7a5500",
  },
  empty: {
    fontFamily: "'Open Sans', sans-serif",
    fontSize: 13,
    color: "#aaa",
    padding: "32px 0",
    textAlign: "center",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
};

export default function BragDocTab({ stats, onEditTask }) {
  const { done, missingImpact } = stats;

  return (
    <div>
      {/* Missing impact alert */}
      {missingImpact.length > 0 && (
        <div style={S.alert}>
          <span style={{ fontSize: 16 }}>⚠️</span>
          <span style={S.alertText}>
            <strong>
              {missingImpact.length} completed task{missingImpact.length > 1 ? "s" : ""}
            </strong>{" "}
            missing an impact statement — click the card to add one.
          </span>
        </div>
      )}

      {/* Empty state */}
      {done.length === 0 && (
        <div style={S.empty}>No completed tasks yet. Mark a task as Done to see it here.</div>
      )}

      {/* Brag cards */}
      <div style={S.list}>
        {done.map(task => (
          <BragCard key={task.id} task={task} onEdit={onEditTask} />
        ))}
      </div>
    </div>
  );
}
