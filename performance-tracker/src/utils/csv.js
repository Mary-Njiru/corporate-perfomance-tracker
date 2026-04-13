// ─────────────────────────────────────────────────────────────────────────────
// CSV helpers
// Skills are stored as pipe-separated strings so they survive a round-trip
// through Excel / Google Sheets without being split by the comma delimiter.
// ─────────────────────────────────────────────────────────────────────────────

const HEADERS = [
  "id", "name", "objective", "status", "priority", "pie", "quarter",
  "reviewPeriod", "requestor", "description", "impact", "visibility",
  "evidenceLink", "feedback", "skills",
];

/**
 * Wrap a cell value in quotes if it contains commas, quotes, or newlines.
 * @param {string|number} value
 * @returns {string}
 */
function escapeCell(value) {
  const str = String(value ?? "");
  if (/[",\n\r]/.test(str)) return `"${str.replace(/"/g, '""')}"`;
  return str;
}

/**
 * Serialise an array of task objects to a CSV string.
 * @param {Array<Object>} tasks
 * @returns {string}
 */
export function tasksToCSV(tasks) {
  const rows = [HEADERS.join(",")];
  for (const task of tasks) {
    const row = HEADERS.map(h => {
      if (h === "skills") return escapeCell((task.skills ?? []).join("|"));
      return escapeCell(task[h] ?? "");
    });
    rows.push(row.join(","));
  }
  return rows.join("\n");
}

/**
 * Parse a CSV string (exported by tasksToCSV) back into task objects.
 * Handles quoted fields containing commas and embedded newlines.
 * @param {string} csv
 * @returns {Array<Object>}
 */
export function csvToTasks(csv) {
  const lines = csv.trim().split(/\r?\n/);
  if (lines.length < 2) return [];

  const headers = parseRow(lines[0]);
  const tasks   = [];

  for (let i = 1; i < lines.length; i++) {
    const values = parseRow(lines[i]);
    if (values.every(v => v === "")) continue; // skip blank lines

    const task = {};
    headers.forEach((h, idx) => {
      const raw = values[idx] ?? "";
      if (h === "id")     task.id = Number(raw) || Date.now() + i;
      else if (h === "skills") task.skills = raw ? raw.split("|").map(s => s.trim()).filter(Boolean) : [];
      else task[h] = raw;
    });
    tasks.push(task);
  }
  return tasks;
}

/**
 * Parse a single CSV row, handling quoted fields correctly.
 * @param {string} line
 * @returns {string[]}
 */
function parseRow(line) {
  const cells = [];
  let cur     = "";
  let inQuote = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuote) {
      if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
      else if (ch === '"') inQuote = false;
      else cur += ch;
    } else {
      if (ch === '"') { inQuote = true; }
      else if (ch === ",") { cells.push(cur); cur = ""; }
      else cur += ch;
    }
  }
  cells.push(cur);
  return cells;
}

/**
 * Trigger a browser download of the given CSV string.
 * @param {string} csvString
 * @param {string} [filename]
 */
export function downloadCSV(csvString, filename = "performance-tracker.csv") {
  const blob = new Blob([csvString], { type: "text/csv;charset=utf-8;" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href     = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
