import { memo } from "react";
import { StatusBadge, PriorityBadge, PieBadge, VisBadge } from "../Badges.jsx";

const EditBadge = () => (
  <div style={{
    display: "inline-flex",
    alignItems: "center",
    gap: 5,
    fontFamily: "'Open Sans', sans-serif",
    fontSize: 12,
    fontWeight: 600,
    color: "#c0392b",
    cursor: "pointer",
  }}>
    ✏️ Edit
  </div>
);

const S = {
  row: { borderBottom: "1px solid #eeecea", cursor: "pointer" },
  checkWrap: { padding: "13px 14px", width: 36 },
  checkBox: (done) => ({
    width: 20,
    height: 20,
    borderRadius: 4,
    border: "1.5px solid #ccc",
    background: done ? "#1a8a47" : "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  }),
  checkMark: { color: "#fff", fontSize: 13, lineHeight: 1 },
  cell: { padding: "13px 14px" },
  taskName: {
    fontFamily: "'Montserrat', sans-serif",
    fontSize: 13,
    fontWeight: 700,
    color: "#1a1a1a",
  },
  taskGoal: {
    fontFamily: "'Open Sans', sans-serif",
    fontSize: 11,
    color: "#999",
    marginTop: 2,
  },
  quarter: {
    fontFamily: "'Open Sans', sans-serif",
    fontSize: 12,
    color: "#777",
    fontWeight: 600,
  },
};

const TaskRow = memo(function TaskRow({ task, onEdit, onToggle }) {
  const isDone = task.status === "Done";

  return (
    <tr style={S.row} onClick={() => onEdit(task)}>
      {/* Checkbox — stopPropagation so it doesn't open the modal */}
      <td
        style={S.checkWrap}
        onClick={e => { e.stopPropagation(); onToggle(task.id); }}
      >
        <div style={S.checkBox(isDone)}>
          {isDone && <span style={S.checkMark}>✓</span>}
        </div>
      </td>

      <td style={S.cell}>
        <div style={S.taskName}>{task.name}</div>
        <div style={S.taskGoal}>{task.objective}</div>
      </td>

      <td style={S.cell}><StatusBadge   status={task.status}     /></td>
      <td style={S.cell}><PriorityBadge priority={task.priority} /></td>
      <td style={S.cell}><PieBadge      pie={task.pie}           /></td>
      <td style={S.cell}><span style={S.quarter}>{task.quarter}</span></td>
      <td style={S.cell}><VisBadge vis={task.visibility} /></td>
      <td
        style={{ ...S.cell, width: 80, textAlign: "center" }}
        onClick={e => { e.stopPropagation(); onEdit(task); }}
      >
        <EditBadge />
      </td>
    </tr>
  );
});

export default TaskRow;
