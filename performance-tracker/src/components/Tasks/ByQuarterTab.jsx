// ByQuarterTab — tasks grouped into Q1–Q4 collapsible sections.

import { useMemo } from "react";
import { QUARTER_OPTIONS } from "../../utils/constants.js";
import TaskTable from "./TaskTable.jsx";

const S = {
  section: { marginBottom: 24 },
  header: {
    background: "#1a1a1a",
    borderRadius: "6px 6px 0 0",
    padding: "10px 16px",
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  qLabel: {
    fontFamily: "'Montserrat', sans-serif",
    fontSize: 12,
    fontWeight: 800,
    letterSpacing: "1.5px",
    textTransform: "uppercase",
    color: "#fff",
  },
  count: {
    fontFamily: "'Open Sans', sans-serif",
    fontSize: 11,
    color: "#aaa",
  },
  tableWrap: {
    border: "1px solid #e8e5de",
    borderTop: "none",
    borderRadius: "0 0 6px 6px",
    overflow: "hidden",
  },
  empty: {
    padding: "16px 20px",
    fontFamily: "'Open Sans', sans-serif",
    fontSize: 12,
    color: "#aaa",
  },
};

export default function ByQuarterTab({ tasks, onEditTask, onToggleDone }) {
  // Group tasks by quarter once, memoised
  const grouped = useMemo(() => {
    return QUARTER_OPTIONS.map(q => ({
      q,
      tasks: tasks.filter(t => t.quarter === q),
    }));
  }, [tasks]);

  return (
    <div>
      {grouped.map(({ q, tasks: qt }) => (
        <div key={q} style={S.section}>
          <div style={S.header}>
            <span style={S.qLabel}>{q}</span>
            <span style={S.count}>{qt.length} task{qt.length !== 1 ? "s" : ""}</span>
          </div>

          <div style={S.tableWrap}>
            {qt.length ? (
              // Re-use TaskTable without toolbar — clean, no code duplication
              <TaskTable
                tasks={qt}
                onEditTask={onEditTask}
                onToggleDone={onToggleDone}
                showToolbar={false}
              />
            ) : (
              <div style={S.empty}>No tasks this quarter.</div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
