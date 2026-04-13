import { memo } from "react";

// ── Reusable sub-components ───────────────────────────────────────────────────

function StatCard({ label, value, color }) {
  return (
    <div style={{
      background: "#fff",
      border: "1px solid #e8e5de",
      borderRadius: 6,
      padding: "20px 22px",
    }}>
      <div style={{
        fontFamily: "'Montserrat', sans-serif",
        fontSize: 9,
        fontWeight: 700,
        letterSpacing: "1.5px",
        textTransform: "uppercase",
        color: "#999",
        marginBottom: 8,
      }}>
        {label}
      </div>
      <div style={{
        fontFamily: "'Montserrat', sans-serif",
        fontSize: 36,
        fontWeight: 800,
        color,
        lineHeight: 1,
      }}>
        {value}
      </div>
    </div>
  );
}

function PieBar({ label, count, pct, color }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
        <span style={{ fontFamily: "'Open Sans', sans-serif", fontSize: 12, fontWeight: 600, color }}>
          {label}
        </span>
        <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 13, fontWeight: 700, color: "#1a1a1a" }}>
          {count}
        </span>
      </div>
      <div style={{ height: 7, background: "#eee", borderRadius: 4 }}>
        <div style={{
          height: 7,
          borderRadius: 4,
          background: color,
          width: `${pct}%`,
          transition: "width 0.6s ease",
        }} />
      </div>
    </div>
  );
}

function QuarterCell({ q, done, total }) {
  return (
    <div style={{
      textAlign: "center",
      padding: "12px 8px",
      border: "1px solid #e8e5de",
      borderRadius: 4,
    }}>
      <div style={{
        fontFamily: "'Montserrat', sans-serif",
        fontSize: 9,
        fontWeight: 700,
        letterSpacing: "1px",
        textTransform: "uppercase",
        color: "#999",
        marginBottom: 4,
      }}>
        {q}
      </div>
      <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 28, fontWeight: 800, color: "#1a5fb4", lineHeight: 1 }}>
        {done}
      </div>
      <div style={{ fontFamily: "'Open Sans', sans-serif", fontSize: 11, color: "#aaa", marginTop: 2 }}>
        of {total} done
      </div>
    </div>
  );
}

// ── OverviewTab ───────────────────────────────────────────────────────────────

const OverviewTab = memo(function OverviewTab({ stats }) {
  const { total, done, inProgress, highDone, highPriority, withImpact, missingImpact, pCount, iCount, eCount, pct, byQuarter, impactPct } = stats;

  const card = (borderColor) => ({
    background: "#fff",
    border: "1px solid #e8e5de",
    borderLeft: `4px solid ${borderColor}`,
    borderRadius: 6,
    padding: "22px 24px",
  });

  return (
    <div>
      {/* Alert banner — missing impact statements */}
      {missingImpact.length > 0 && (
        <div style={{
          background: "#fff8e6",
          border: "1px solid #f5d78e",
          borderRadius: 4,
          padding: "10px 16px",
          marginBottom: 20,
          display: "flex",
          gap: 10,
          alignItems: "center",
        }}>
          <span style={{ fontSize: 16 }}>⚠️</span>
          <span style={{ fontFamily: "'Open Sans', sans-serif", fontSize: 13, color: "#7a5500" }}>
            <strong>{missingImpact.length} completed task{missingImpact.length > 1 ? "s" : ""}</strong>{" "}
            {missingImpact.length > 1 ? "are" : "is"} missing an impact statement. Go to All Tasks to add one.
          </span>
        </div>
      )}

      {/* Stat cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        <StatCard label="Total Tasks"         value={total}                                      color="#1a1a1a" />
        <StatCard label="Completed"            value={done.length}                                color="#1a8a47" />
        <StatCard label="In Progress"          value={inProgress.length}                          color="#1a5fb4" />
        <StatCard label="High Priority Done"   value={`${highDone.length} of ${highPriority.length}`} color="#c0392b" />
      </div>

      {/* Two-column cards */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>

        {/* PIE Breakdown */}
        <div style={card("#c0392b")}>
          <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 13, fontWeight: 800, color: "#1a1a1a", marginBottom: 18 }}>
            PIE Framework Breakdown
          </div>
          <PieBar label="P — Performance" count={pCount} pct={pct(pCount)} color="#4a55c9" />
          <PieBar label="I — Image"       count={iCount} pct={pct(iCount)} color="#1a8a6e" />
          <PieBar label="E — Exposure"    count={eCount} pct={pct(eCount)} color="#c0392b" />

          <div style={{
            background: "#fffbf0",
            border: "1px solid #f5d78e",
            borderLeft: "3px solid #e8a838",
            borderRadius: "0 4px 4px 0",
            padding: "10px 12px",
            marginTop: 16,
          }}>
            <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 10, fontWeight: 700, color: "#b8680b", marginBottom: 3 }}>
              💡 Coaching Note
            </div>
            <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: 12, color: "#7a5500", margin: 0, lineHeight: 1.6 }}>
              Aim for ~60% Performance, ~30% Image, ~10% Exposure. Heavy P-loading is normal early career — shift toward I + E as you grow. Zero E tasks means leadership above your manager doesn&apos;t know you exist.
            </p>
          </div>
        </div>

        {/* Quarterly Completion */}
        <div style={card("#1a5fb4")}>
          <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 13, fontWeight: 800, color: "#1a1a1a", marginBottom: 16 }}>
            Quarterly Completion
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 20 }}>
            {byQuarter.map(({ q, done: qDone, total: qTotal }) => (
              <QuarterCell key={q} q={q} done={qDone} total={qTotal} />
            ))}
          </div>

          <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: "0.5px", color: "#777", marginBottom: 8, textTransform: "uppercase" }}>
            Tasks with Proof of Impact
          </div>
          <div style={{ height: 10, background: "#eee", borderRadius: 5 }}>
            <div style={{
              height: 10,
              borderRadius: 5,
              background: "#1a8a47",
              width: `${impactPct}%`,
              transition: "width 0.6s ease",
            }} />
          </div>
          <div style={{ fontFamily: "'Open Sans', sans-serif", fontSize: 12, color: "#999", marginTop: 6 }}>
            {withImpact.length} of {done.length} completed tasks have quantifiable impact
          </div>
        </div>
      </div>
    </div>
  );
});

export default OverviewTab;
