// TaskTable — renders the dark-header table with optional filter toolbar.
// Used by both the "All Tasks" tab (with toolbar) and "By Quarter" (no toolbar).

import TaskRow from "./TaskRow.jsx";
import { STATUS_OPTIONS, PIE_OPTIONS, QUARTER_OPTIONS } from "../../utils/constants.js";

// ── Shared table header ───────────────────────────────────────────────────────
const COLUMNS = ["", "Task / Objective", "Status", "Priority", "PIE", "Quarter", "Visibility", "Edit Task"];

export function TableHead() {
  return (
    <thead>
      <tr style={{ background: "#1a1a1a" }}>
        {COLUMNS.map((h, i) => (
          <th
            key={i}
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "1px",
              textTransform: "uppercase",
              color: "#fff",
              padding: "11px 14px",
              textAlign: "left",
              whiteSpace: "nowrap",
            }}
          >
            {h}
          </th>
        ))}
      </tr>
    </thead>
  );
}

// ── Filter select ─────────────────────────────────────────────────────────────
const selStyle = {
  fontFamily: "'Open Sans', sans-serif",
  fontSize: 12,
  fontWeight: 600,
  color: "#444",
  border: "1px solid #d8d5ce",
  background: "#fff",
  padding: "7px 28px 7px 12px",
  borderRadius: 4,
  cursor: "pointer",
  appearance: "none",
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%23888'/%3E%3C/svg%3E")`,
  backgroundRepeat: "no-repeat",
  backgroundPosition: "right 9px center",
};

// ── Main component ────────────────────────────────────────────────────────────
export default function TaskTable({
  tasks,
  onEditTask,
  onToggleDone,
  // Filter props — optional; omit to hide the toolbar
  showToolbar = false,
  filterStatus, setFilterStatus,
  filterPie,    setFilterPie,
  filterQ,      setFilterQ,
  onAddTask,
}) {
  return (
    <div>
      {showToolbar && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <div style={{ display: "flex", gap: 10 }}>
            <select style={selStyle} value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
              <option value="all">All Statuses</option>
              {STATUS_OPTIONS.map(o => <option key={o}>{o}</option>)}
            </select>
            <select style={selStyle} value={filterPie} onChange={e => setFilterPie(e.target.value)}>
              <option value="all">All PIE</option>
              {PIE_OPTIONS.map(o => <option key={o}>{o}</option>)}
            </select>
            <select style={selStyle} value={filterQ} onChange={e => setFilterQ(e.target.value)}>
              <option value="all">All Quarters</option>
              {QUARTER_OPTIONS.map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
          <button
            onClick={onAddTask}
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: "0.5px",
              padding: "9px 20px",
              background: "#c0392b",
              color: "#fff",
              border: "none",
              borderRadius: 4,
              cursor: "pointer",
            }}
          >
            + ADD TASK
          </button>
        </div>
      )}

      <div style={{ border: "1px solid #e8e5de", borderRadius: 6, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <TableHead />
          <tbody>
            {tasks.length ? (
              tasks.map(t => (
                <TaskRow
                  key={t.id}
                  task={t}
                  onEdit={onEditTask}
                  onToggle={onToggleDone}
                />
              ))
            ) : (
              <tr>
                <td
                  colSpan={8}
                  style={{
                    textAlign: "center",
                    padding: 28,
                    fontFamily: "'Open Sans', sans-serif",
                    fontSize: 13,
                    color: "#aaa",
                  }}
                >
                  No tasks match the current filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
