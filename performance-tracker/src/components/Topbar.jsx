// Topbar — fixed app header with title, subtitle, FY badge, and CSV actions.

const S = {
  bar: {
    background: "#fff",
    borderBottom: "2px solid #c0392b",
    padding: "0 36px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: 58,
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  left: { display: "flex", alignItems: "baseline", gap: 10 },
  title: {
    fontFamily: "'Montserrat', sans-serif",
    fontSize: 20,
    fontWeight: 800,
    color: "#1a1a1a",
    letterSpacing: "-0.5px",
  },
  sub: {
    fontFamily: "'Montserrat', sans-serif",
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: "2px",
    textTransform: "uppercase",
    color: "#bbb",
  },
  right: { display: "flex", alignItems: "center", gap: 10 },
  fyBadge: {
    fontFamily: "'Montserrat', sans-serif",
    fontSize: 12,
    fontWeight: 800,
    letterSpacing: "1px",
    background: "#1a1a1a",
    color: "#fff",
    padding: "4px 14px",
    borderRadius: 4,
  },
  csvBtn: {
    fontFamily: "'Open Sans', sans-serif",
    fontSize: 11,
    fontWeight: 600,
    color: "#666",
    background: "none",
    border: "1px solid #d8d5ce",
    borderRadius: 4,
    padding: "4px 12px",
    cursor: "pointer",
  },
};

export default function Topbar({ onExport, onImport }) {
  const year = new Date().getFullYear();

  const handleImportClick = () => {
    const input = document.createElement("input");
    input.type   = "file";
    input.accept = ".csv";
    input.onchange = e => onImport(e.target.files[0]);
    input.click();
  };

  return (
    <header style={S.bar}>
      <div style={S.left}>
        <span style={S.title}>Kalekye Performance Tracker</span>
        <span style={S.sub}>Corporate</span>
      </div>
      <div style={S.right}>
        <button style={S.csvBtn} onClick={handleImportClick}>Import CSV</button>
        <button style={S.csvBtn} onClick={onExport}>Export CSV</button>
        <span style={S.fyBadge}>FY {year}</span>
      </div>
    </header>
  );
}
