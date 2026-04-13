import { useState, useCallback } from "react";
import { useTasks }      from "./hooks/useTasks.js";
import { EMPTY_TASK, QUARTER_OPTIONS } from "./utils/constants.js";

import Topbar     from "./components/Topbar.jsx";
import Tabs       from "./components/Tabs.jsx";
import TaskTable  from "./components/Tasks/TaskTable.jsx";
import TaskModal  from "./components/Modal/TaskModal.jsx";
import BragCard   from "./components/BragDoc/BragCard.jsx";
import OverviewTab from "./components/Overview/OverviewTab.jsx";

export default function App() {
  const [activeTab, setActiveTab] = useState("overview");
  const [modal, setModal]         = useState(null); // null | task object

  const {
    tasks, filteredTasks, stats,
    saveTask, deleteTask, toggleDone,
    filterStatus, setFilterStatus,
    filterPie,    setFilterPie,
    filterQ,      setFilterQ,
    exportCSV, importCSV,
  } = useTasks();

  // ── Modal helpers ────────────────────────────────────────────────────────────
  const openAdd  = useCallback(() => setModal({ ...EMPTY_TASK }), []);
  const openEdit = useCallback(task => setModal(task), []);
  const closeModal = useCallback(() => setModal(null), []);

  const handleSave = useCallback(form => {
    saveTask(form);
    closeModal();
  }, [saveTask, closeModal]);

  const handleDelete = useCallback(id => {
    deleteTask(id);
    closeModal();
  }, [deleteTask, closeModal]);

  // ── Tab switch — reset filters ────────────────────────────────────────────────
  const handleTabChange = useCallback(tab => {
    setActiveTab(tab);
    setFilterStatus("all");
    setFilterPie("all");
    setFilterQ("all");
  }, [setFilterStatus, setFilterPie, setFilterQ]);

  // ── Derived lists for Brag Doc ───────────────────────────────────────────────
  const doneTasks = tasks.filter(t => t.status === "Done");

  return (
    <div style={{ minHeight: "100vh", background: "#f9f9f9" }}>
      <Topbar onExport={exportCSV} onImport={importCSV} />
      <Tabs activeTab={activeTab} onChange={handleTabChange} />

      <main style={{ padding: "28px 48px", maxWidth: "95%", margin: "0 auto" }}>

        {/* ── Overview ── */}
        {activeTab === "overview" && (
          <OverviewTab stats={stats} />
        )}

        {/* ── All Tasks ── */}
        {activeTab === "tasks" && (
          <TaskTable
            tasks={filteredTasks}
            onEditTask={openEdit}
            onToggleDone={toggleDone}
            showToolbar
            filterStatus={filterStatus} setFilterStatus={setFilterStatus}
            filterPie={filterPie}       setFilterPie={setFilterPie}
            filterQ={filterQ}           setFilterQ={setFilterQ}
            onAddTask={openAdd}
          />
        )}

        {/* ── By Quarter ── */}
        {activeTab === "quarter" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {QUARTER_OPTIONS.map(q => {
              const qt = tasks.filter(t => t.quarter === q);
              return (
                <div key={q}>
                  <div style={{
                    background: "#1a1a1a",
                    borderRadius: "6px 6px 0 0",
                    padding: "10px 16px",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                  }}>
                    <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 12, fontWeight: 800, letterSpacing: "1.5px", textTransform: "uppercase", color: "#fff" }}>{q}</span>
                    <span style={{ fontFamily: "'Open Sans', sans-serif", fontSize: 11, color: "#aaa" }}>{qt.length} task{qt.length !== 1 ? "s" : ""}</span>
                  </div>
                  <div style={{ border: "1px solid #e8e5de", borderTop: "none", borderRadius: "0 0 6px 6px", overflow: "hidden" }}>
                    {qt.length ? (
                      <TaskTable
                        tasks={qt}
                        onEditTask={openEdit}
                        onToggleDone={toggleDone}
                      />
                    ) : (
                      <div style={{ padding: "16px 20px", fontFamily: "'Open Sans', sans-serif", fontSize: 12, color: "#aaa" }}>
                        No tasks this quarter.
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ── Brag Doc ── */}
        {activeTab === "brag" && (
          <div>
            {stats.missingImpact.length > 0 && (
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
                  <strong>{stats.missingImpact.length} completed task{stats.missingImpact.length > 1 ? "s" : ""}</strong> missing an impact statement — click the card to add one.
                </span>
              </div>
            )}

            {doneTasks.length === 0 ? (
              <div style={{ fontFamily: "'Open Sans', sans-serif", fontSize: 13, color: "#aaa", padding: "32px 0", textAlign: "center" }}>
                No completed tasks yet. Mark a task as Done to see it here.
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {doneTasks.map(t => (
                  <BragCard key={t.id} task={t} onEdit={openEdit} />
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Modal — rendered at root level so z-index works correctly */}
      {modal && (
        <TaskModal
          task={modal}
          onClose={closeModal}
          onSave={handleSave}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
