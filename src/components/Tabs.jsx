// Tabs — horizontal nav bar below the Topbar.

const TABS = [
  { key: "overview", label: "Overview"    },
  { key: "tasks",    label: "All Tasks"   },
  { key: "quarter",  label: "By Quarter"  },
  { key: "brag",     label: "Brag Doc"    },
];

const S = {
  bar: {
    background: "#fff",
    padding: "0 36px",
    display: "flex",
    borderBottom: "1px solid #e8e5de",
  },
  btn: (active) => ({
    fontFamily: "'Montserrat', sans-serif",
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: "1.5px",
    textTransform: "uppercase",
    padding: "14px 20px",
    cursor: "pointer",
    background: "none",
    border: "none",
    borderBottom: `2px solid ${active ? "#c0392b" : "transparent"}`,
    color: active ? "#c0392b" : "#888",
    marginBottom: -1,
    transition: "color 0.15s",
  }),
};

export default function Tabs({ activeTab, onChange }) {
  return (
    <nav style={S.bar}>
      {TABS.map(({ key, label }) => (
        <button
          key={key}
          style={S.btn(activeTab === key)}
          onClick={() => onChange(key)}
        >
          {label}
        </button>
      ))}
    </nav>
  );
}
