// Shared badge components used across TaskRow, TaskModal, and BragCard.
// Colour maps live in utils/taskHelpers.js; badges import from there.

import { STATUS_COLORS, PRIORITY_COLORS, PIE_COLORS, VIS_COLORS } from "../utils/taskHelpers.js";

const pill = (bg, color, extra = {}) => ({
  background: bg,
  color,
  fontFamily: "'Open Sans', sans-serif",
  fontSize: 11,
  fontWeight: 600,
  padding: "3px 9px",
  borderRadius: 20,
  whiteSpace: "nowrap",
  display: "inline-block",
  ...extra,
});

export function StatusBadge({ status }) {
  const [bg, color] = STATUS_COLORS[status] ?? STATUS_COLORS["Not Started"];
  return <span style={pill(bg, color)}>{status}</span>;
}

export function PriorityBadge({ priority }) {
  const [bg, color] = PRIORITY_COLORS[priority] ?? PRIORITY_COLORS["Low"];
  return <span style={pill(bg, color, { fontWeight: 700 })}>{priority}</span>;
}

export function PieBadge({ pie }) {
  const [bg, color] = PIE_COLORS[pie] ?? PIE_COLORS["P"];
  return (
    <span style={pill(bg, color, { fontFamily: "'Montserrat', sans-serif", fontWeight: 700, padding: "3px 10px" })}>
      {pie}
    </span>
  );
}

export function VisBadge({ vis }) {
  const [bg, color] = VIS_COLORS[vis] ?? ["#F2F2F2", "#666"];
  return <span style={pill(bg, color)}>{vis}</span>;
}
