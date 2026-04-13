import { useState, useCallback } from "react";

// Layout
import Topbar from "./components/Topbar.jsx";
import Tabs   from "./components/Tabs.jsx";

// Tab pages — each owns its own layout; App stays thin
import OverviewTab  from "./components/Overview/OverviewTab.jsx";
import AllTasksTab  from "./components/Tasks/AllTasksTab.jsx";
import ByQuarterTab from "./components/Tasks/ByQuarterTab.jsx";
import BragDocTab   from "./components/BragDoc/BragDocTab.jsx";

// Modal
import TaskModal from "./components/Modal/TaskModal.jsx";

// State
import { useTasks }   from "./hooks/useTasks.js";
import { EMPTY_TASK } from "./utils/constants.js";

// ─────────────────────────────────────────────────────────────────────────────
// App — intentionally thin.
// All task state lives in useTasks; App only handles tab routing + modal wiring.
// ─────────────────────────────────────────────────────────────────────────────

export default function App() {
  const [activeTab, setActiveTab] = useState("overview");
  const [modal, setModal]         = useState(null); // null | task object

  const {
    tasks,
    filteredTasks,
    stats,
    saveTask,
    deleteTask,
    toggleDone,
    filterStatus, setFilterStatus,
    filterPie,    setFilterPie,
    filterQ,      setFilterQ,
    resetFilters,
    exportCSV,
    importCSV,
  } = useTasks();

  // ── Modal helpers ───────────────────────────────────────────────────────────
  const openAdd    = useCallback(() => setModal({ ...EMPTY_TASK }), []);
  const openEdit   = useCallback(task => setModal(task), []);
  const closeModal = useCallback(() => setModal(null), []);

  const handleSave = useCallback(form => {
    saveTask(form);
    closeModal();
  }, [saveTask, closeModal]);

  const handleDelete = useCallback(id => {
    deleteTask(id);
    closeModal();
  }, [deleteTask, closeModal]);

  // Reset filters when switching tabs so stale filter state doesn't confuse
  const handleTabChange = useCallback(tab => {
    setActiveTab(tab);
    resetFilters();
  }, [resetFilters]);

  return (
    <div style={{ minHeight: "100vh", background: "#F9F9F9" }}>
      <Topbar onExport={exportCSV} onImport={importCSV} />

      <Tabs activeTab={activeTab} onChange={handleTabChange} />

      <main style={{ padding: "28px 36px", maxWidth: 1200, margin: "0 auto" }}>
        {activeTab === "overview" && (
          <OverviewTab stats={stats} />
        )}

        {activeTab === "tasks" && (
          <AllTasksTab
            filteredTasks={filteredTasks}
            onEditTask={openEdit}
            onToggleDone={toggleDone}
            onAddTask={openAdd}
            filterStatus={filterStatus} setFilterStatus={setFilterStatus}
            filterPie={filterPie}       setFilterPie={setFilterPie}
            filterQ={filterQ}           setFilterQ={setFilterQ}
          />
        )}

        {activeTab === "quarter" && (
          <ByQuarterTab
            tasks={tasks}
            onEditTask={openEdit}
            onToggleDone={toggleDone}
          />
        )}

        {activeTab === "brag" && (
          <BragDocTab
            stats={stats}
            onEditTask={openEdit}
          />
        )}
      </main>

      {/* Modal — at root so z-index overlays everything */}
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
