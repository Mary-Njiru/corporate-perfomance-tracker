import { useState, useEffect, useCallback } from "react";
import {
  EMPTY_TASK,
  STATUS_OPTIONS, PRIORITY_OPTIONS, PIE_OPTIONS,
  QUARTER_OPTIONS, REVIEW_OPTIONS, VISIBILITY_OPTIONS,
  OBJECTIVE_OPTIONS, SKILLS_LIST,
} from "../../utils/constants.js";

// ── Sub-components ────────────────────────────────────────────────────────────

function SectionTitle({ title }) {
  return (
    <div style={{
      fontFamily: "'Montserrat', sans-serif",
      fontSize: 11,
      fontWeight: 800,
      letterSpacing: "1.5px",
      textTransform: "uppercase",
      color: "#c0392b",
      borderBottom: "1px solid #f0ede5",
      paddingBottom: 6,
      marginTop: 22,
      marginBottom: 4,
    }}>
      {title}
    </div>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────

const labelStyle = {
  fontFamily: "'Montserrat', sans-serif",
  fontSize: 10,
  fontWeight: 700,
  letterSpacing: "0.8px",
  textTransform: "uppercase",
  color: "#666",
  display: "block",
  marginBottom: 2,
  marginTop: 14,
};

const inputStyle = {
  width: "100%",
  fontFamily: "'Open Sans', sans-serif",
  fontSize: 13,
  padding: "8px 10px",
  border: "1px solid #d8d5ce",
  borderRadius: 4,
  color: "#1a1a1a",
  background: "#fff",
  marginTop: 4,
  boxSizing: "border-box",
};

// ── Main component ────────────────────────────────────────────────────────────

export default function TaskModal({ task, onClose, onSave, onDelete }) {
  const [form, setForm] = useState({ ...EMPTY_TASK, ...task });
  const isEdit = !!task?.id;

  const set = useCallback((k, v) => setForm(f => ({ ...f, [k]: v })), []);

  const toggleSkill = useCallback(s =>
    setForm(f => ({
      ...f,
      skills: f.skills.includes(s)
        ? f.skills.filter(x => x !== s)
        : [...f.skills, s],
    })), []);

  // Close on Escape
  useEffect(() => {
    const handler = e => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // Sync form if the task prop changes (e.g. opening a different task)
  useEffect(() => {
    setForm({ ...EMPTY_TASK, ...task });
  }, [task]);

  const handleSave = () => {
    if (!form.name.trim()) return; // guard: name is required
    onSave(form);
  };

  const handleDelete = () => {
    if (window.confirm("Delete this task? This cannot be undone.")) {
      onDelete(form.id);
    }
  };

  return (
    <div
      onClick={e => e.target === e.currentTarget && onClose()}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.4)",
        zIndex: 1000,
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        paddingTop: 40,
        overflowY: "auto",
      }}
    >
      <div style={{
        background: "#fff",
        borderRadius: 6,
        width: 600,
        maxWidth: "96%",
        padding: "28px 32px",
        position: "relative",
        marginBottom: 40,
      }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
          <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 17, fontWeight: 800, color: "#1a1a1a" }}>
            {isEdit ? "Edit Task" : "Add New Task"}
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: "#999", lineHeight: 1 }}>×</button>
        </div>

        {/* ── Task Details ── */}
        <SectionTitle title="Task Details" />

        <label style={labelStyle}>Task / Objective *</label>
        <input
          style={inputStyle}
          value={form.name}
          onChange={e => set("name", e.target.value)}
          placeholder="e.g. Launch Q3 Email Campaign"
        />

        <label style={labelStyle}>Company Objective</label>
        <select style={inputStyle} value={form.objective} onChange={e => set("objective", e.target.value)}>
          <option value="">Select…</option>
          {OBJECTIVE_OPTIONS.map(o => <option key={o}>{o}</option>)}
        </select>

        <label style={labelStyle}>Description</label>
        <textarea
          style={{ ...inputStyle, minHeight: 64, resize: "vertical" }}
          value={form.description}
          onChange={e => set("description", e.target.value)}
          placeholder="What did you do, and how?"
        />

        {/* ── Classification ── */}
        <SectionTitle title="Classification" />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
          {[
            ["Status",   STATUS_OPTIONS,   "status"],
            ["Priority", PRIORITY_OPTIONS, "priority"],
            ["PIE",      PIE_OPTIONS,      "pie"],
          ].map(([lbl, opts, key]) => (
            <div key={key}>
              <label style={labelStyle}>{lbl}</label>
              <select style={inputStyle} value={form[key]} onChange={e => set(key, e.target.value)}>
                {opts.map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
          {[
            ["Quarter",       QUARTER_OPTIONS,    "quarter"],
            ["Review Period", REVIEW_OPTIONS,     "reviewPeriod"],
            ["Visibility",    VISIBILITY_OPTIONS, "visibility"],
          ].map(([lbl, opts, key]) => (
            <div key={key}>
              <label style={labelStyle}>{lbl}</label>
              <select style={inputStyle} value={form[key]} onChange={e => set(key, e.target.value)}>
                {opts.map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
          ))}
        </div>

        <label style={labelStyle}>Requestor (who can validate)</label>
        <input
          style={inputStyle}
          value={form.requestor}
          onChange={e => set("requestor", e.target.value)}
          placeholder="e.g. Sarah Chen (VP Marketing)"
        />

        {/* ── Impact ── */}
        <SectionTitle title="Impact" />

        <div style={{
          background: "#fffbf0",
          border: "1px solid #f5d78e",
          borderRadius: 4,
          padding: "8px 12px",
          marginBottom: 2,
        }}>
          <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 11, fontWeight: 700, color: "#b8680b" }}>
            ⭐ Most important field
          </div>
          <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: 12, color: "#7a5500", margin: "2px 0 0" }}>
            Use real numbers: revenue, %, time saved, leads, users. Vague statements get ignored in reviews.
          </p>
        </div>
        <textarea
          style={{ ...inputStyle, minHeight: 72, resize: "vertical", border: "1px solid #f5d78e", background: "#fffef8" }}
          value={form.impact}
          onChange={e => set("impact", e.target.value)}
          placeholder='"Increased email revenue by 22% QoQ; list grew 18k -> 22k"'
        />

        <label style={labelStyle}>Evidence Link (optional)</label>
        <input
          style={inputStyle}
          value={form.evidenceLink}
          onChange={e => set("evidenceLink", e.target.value)}
          placeholder="https://..."
        />

        <label style={labelStyle}>Feedback Received (exact quotes + name)</label>
        <textarea
          style={{ ...inputStyle, minHeight: 56, resize: "vertical" }}
          value={form.feedback}
          onChange={e => set("feedback", e.target.value)}
          placeholder='"Great work on the launch." — Manager Name'
        />

        {/* ── Skills ── */}
        <SectionTitle title="Skills Demonstrated" />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 6 }}>
          {SKILLS_LIST.map(s => {
            const on = form.skills.includes(s);
            return (
              <button
                key={s}
                onClick={() => toggleSkill(s)}
                style={{
                  fontFamily: "'Open Sans', sans-serif",
                  fontSize: 12,
                  fontWeight: 600,
                  padding: "5px 13px",
                  borderRadius: 20,
                  border: `1px solid ${on ? "#c0392b" : "#d8d5ce"}`,
                  background: on ? "#c0392b" : "#fff",
                  color: on ? "#fff" : "#555",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                {s}
              </button>
            );
          })}
        </div>

        {/* ── Actions ── */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginTop: 24,
          borderTop: "1px solid #eee",
          paddingTop: 16,
        }}>
          {isEdit ? (
            <button
              onClick={handleDelete}
              style={{
                fontFamily: "'Open Sans', sans-serif",
                fontSize: 13,
                fontWeight: 600,
                padding: "8px 18px",
                border: "1px solid #e0ddd6",
                borderRadius: 4,
                background: "#fff",
                color: "#c0392b",
                cursor: "pointer",
              }}
            >
              Delete Task
            </button>
          ) : <div />}

          <div style={{ display: "flex", gap: 10 }}>
            <button
              onClick={onClose}
              style={{
                fontFamily: "'Open Sans', sans-serif",
                fontSize: 13,
                padding: "8px 18px",
                border: "1px solid #d8d5ce",
                borderRadius: 4,
                background: "#fff",
                color: "#555",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: 13,
                fontWeight: 700,
                padding: "8px 22px",
                border: "none",
                borderRadius: 4,
                background: "#c0392b",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              Save Task
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
