import { memo } from "react";
import { PieBadge, VisBadge } from "../Badges.jsx";

const BragCard = memo(function BragCard({ task, onEdit }) {
  return (
    <div
      onClick={() => onEdit(task)}
      style={{
        background: "#1a1a1a",
        borderRadius: 6,
        padding: "20px 22px",
        cursor: "pointer",
        border: "1px solid #2a2a2a",
        transition: "background 0.15s",
      }}
    >
      {/* Header row */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 10 }}>
        <div>
          <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 15, fontWeight: 800, color: "#fff" }}>
            {task.name}
          </div>
          <div style={{ fontFamily: "'Open Sans', sans-serif", fontSize: 12, color: "#888", marginTop: 3 }}>
            {task.objective} · {task.quarter} · {task.reviewPeriod}
          </div>
        </div>
        <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
          <PieBadge pie={task.pie} />
          <VisBadge vis={task.visibility} />
        </div>
      </div>

      {/* Impact block */}
      {task.impact ? (
        <div style={{
          background: "#0d3d24",
          border: "1px solid #1a8a47",
          borderRadius: 4,
          padding: "10px 14px",
          marginBottom: 10,
        }}>
          <div style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 10,
            fontWeight: 700,
            color: "#1a8a47",
            letterSpacing: "1px",
            marginBottom: 4,
          }}>
            📈 QUANTIFIABLE IMPACT
          </div>
          <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: 13, color: "#a8f0c0", margin: 0, lineHeight: 1.6 }}>
            {task.impact}
          </p>
        </div>
      ) : (
        <div style={{
          background: "#3d2800",
          border: "1px solid #e8a838",
          borderRadius: 4,
          padding: "10px 14px",
          marginBottom: 10,
        }}>
          <div style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 10,
            fontWeight: 700,
            color: "#f5c842",
            letterSpacing: "1px",
          }}>
            ⚠️ IMPACT STATEMENT MISSING — click to add
          </div>
        </div>
      )}

      {/* Feedback quote */}
      {task.feedback && (
        <div style={{
          background: "#1e1e1e",
          borderLeft: "3px solid #555",
          padding: "8px 12px",
          marginBottom: 10,
          borderRadius: "0 4px 4px 0",
        }}>
          <p style={{
            fontFamily: "'Open Sans', sans-serif",
            fontSize: 12,
            color: "#bbb",
            margin: 0,
            fontStyle: "italic",
            lineHeight: 1.6,
          }}>
            {task.feedback}
          </p>
        </div>
      )}

      {/* Requestor */}
      {task.requestor && (
        <div style={{ fontFamily: "'Open Sans', sans-serif", fontSize: 11, color: "#666", marginBottom: 8 }}>
          Validated by: <span style={{ color: "#999" }}>{task.requestor}</span>
        </div>
      )}

      {/* Skills */}
      {task.skills?.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {task.skills.map(s => (
            <span
              key={s}
              style={{
                fontFamily: "'Open Sans', sans-serif",
                fontSize: 10,
                fontWeight: 600,
                color: "#888",
                border: "1px solid #333",
                borderRadius: 20,
                padding: "2px 9px",
              }}
            >
              {s}
            </span>
          ))}
        </div>
      )}
    </div>
  );
});

export default BragCard;
