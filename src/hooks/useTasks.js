import { useState, useCallback, useMemo, useEffect } from "react";
import { storage }           from "../api/storage.js";
import { SEED_TASKS }        from "../utils/constants.js";
import { deriveStats }       from "../utils/taskHelpers.js";
import { tasksToCSV, csvToTasks, downloadCSV } from "../utils/csv.js";

// ─────────────────────────────────────────────────────────────────────────────
// useTasks
// Central state hub for the entire app.
// Returns tasks, derived stats, filter state, and all action callbacks.
// ─────────────────────────────────────────────────────────────────────────────

export function useTasks() {
  // ── Task list ───────────────────────────────────────────────────────────────
  const [tasks, setTasksRaw] = useState(() => storage.load() ?? SEED_TASKS);

  // Persist on every change
  const setTasks = useCallback(updater => {
    setTasksRaw(prev => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      storage.save(next);
      return next;
    });
  }, []);

  // ── CRUD ────────────────────────────────────────────────────────────────────
  const addTask = useCallback(task => {
    setTasks(prev => [...prev, { ...task, id: Date.now() }]);
  }, [setTasks]);

  const updateTask = useCallback(updated => {
    setTasks(prev => prev.map(t => t.id === updated.id ? updated : t));
  }, [setTasks]);

  const deleteTask = useCallback(id => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, [setTasks]);

  /** Save handles both add and update — dispatches based on presence of id. */
  const saveTask = useCallback(form => {
    if (form.id) updateTask(form);
    else         addTask(form);
  }, [addTask, updateTask]);

  /** Toggle a task between Done and its previous in-progress state. */
  const toggleDone = useCallback(id => {
    setTasks(prev =>
      prev.map(t =>
        t.id === id
          ? { ...t, status: t.status === "Done" ? "In Progress" : "Done" }
          : t
      )
    );
  }, [setTasks]);

  // ── Filters ─────────────────────────────────────────────────────────────────
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterPie,    setFilterPie]    = useState("all");
  const [filterQ,      setFilterQ]      = useState("all");

  const resetFilters = useCallback(() => {
    setFilterStatus("all");
    setFilterPie("all");
    setFilterQ("all");
  }, []);

  const filteredTasks = useMemo(() => {
    return tasks.filter(t => {
      if (filterStatus !== "all" && t.status  !== filterStatus) return false;
      if (filterPie    !== "all" && t.pie     !== filterPie)    return false;
      if (filterQ      !== "all" && t.quarter !== filterQ)      return false;
      return true;
    });
  }, [tasks, filterStatus, filterPie, filterQ]);

  // ── Derived stats (memoised) ─────────────────────────────────────────────────
  const stats = useMemo(() => deriveStats(tasks), [tasks]);

  // ── CSV export ──────────────────────────────────────────────────────────────
  const exportCSV = useCallback(() => {
    const year = new Date().getFullYear();
    downloadCSV(tasksToCSV(tasks), `performance-tracker-${year}.csv`);
  }, [tasks]);

  // ── CSV import ──────────────────────────────────────────────────────────────
  const importCSV = useCallback(file => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      const parsed = csvToTasks(e.target.result);
      if (parsed.length) setTasks(parsed);
    };
    reader.readAsText(file);
  }, [setTasks]);

  return {
    // Data
    tasks,
    filteredTasks,
    stats,

    // CRUD
    saveTask,
    deleteTask,
    toggleDone,

    // Filters
    filterStatus, setFilterStatus,
    filterPie,    setFilterPie,
    filterQ,      setFilterQ,
    resetFilters,

    // CSV
    exportCSV,
    importCSV,
  };
}
