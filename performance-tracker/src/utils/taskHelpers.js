// ─────────────────────────────────────────────────────────────────────────────
// Badge colour maps
// Each map: value → [background, textColor]
// ─────────────────────────────────────────────────────────────────────────────

export const STATUS_COLORS = {
  Done:          ["#E6F9EE", "#1a8a47"],
  "In Progress": ["#E8F0FB", "#1a5fb4"],
  Blocked:       ["#FEE8E7", "#c0392b"],
  "Not Started": ["#F2F2F2", "#777"],
};

export const PRIORITY_COLORS = {
  High:   ["#FEE8E7", "#c0392b"],
  Medium: ["#FEF3E2", "#b8680b"],
  Low:    ["#F2F2F2", "#777"],
};

export const PIE_COLORS = {
  P: ["#EEF0FD", "#4a55c9"],
  I: ["#E8F8F5", "#1a8a6e"],
  E: ["#FFF8E6", "#b8860b"],
};

export const VIS_COLORS = {
  VP:                ["#FEE8E7", "#c0392b"],
  "Exec/C-Suite":    ["#E8F0FB", "#1a5fb4"],
  Director:          ["#F0EDFD", "#5c4ecf"],
  "Cross-functional":["#E6F9F4", "#12836a"],
  "Manager only":    ["#F2F2F2", "#666"],
};

// ─────────────────────────────────────────────────────────────────────────────
// Derived stats — computed once in useTasks and consumed across tabs
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Returns a stats object used by OverviewTab and other tabs.
 * @param {Array} tasks
 */
export function deriveStats(tasks) {
  const done         = tasks.filter(t => t.status === "Done");
  const inProgress   = tasks.filter(t => t.status === "In Progress");
  const highPriority = tasks.filter(t => t.priority === "High");
  const highDone     = tasks.filter(t => t.priority === "High" && t.status === "Done");
  const withImpact   = done.filter(t => t.impact?.trim());
  const missingImpact= done.filter(t => !t.impact?.trim());

  const pCount = tasks.filter(t => t.pie === "P").length;
  const iCount = tasks.filter(t => t.pie === "I").length;
  const eCount = tasks.filter(t => t.pie === "E").length;

  const pct = n => (tasks.length ? Math.round((n / tasks.length) * 100) : 0);

  const byQuarter = ["Q1", "Q2", "Q3", "Q4"].map(q => ({
    q,
    total: tasks.filter(t => t.quarter === q).length,
    done:  tasks.filter(t => t.quarter === q && t.status === "Done").length,
  }));

  return {
    total:        tasks.length,
    done,
    inProgress,
    highPriority,
    highDone,
    withImpact,
    missingImpact,
    pCount, iCount, eCount,
    pct,
    byQuarter,
    impactPct: done.length ? Math.round((withImpact.length / done.length) * 100) : 0,
  };
}
