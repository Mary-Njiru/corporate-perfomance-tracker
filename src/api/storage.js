// ─────────────────────────────────────────────────────────────────────────────
// Storage adapter
//
// Currently uses localStorage for zero-config, single-user persistence.
// To switch to Supabase for cross-device sync, uncomment the Supabase section
// below and set VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY in a .env file.
// ─────────────────────────────────────────────────────────────────────────────

const KEY = "pt_tasks_v2";

// ── localStorage adapter (active) ────────────────────────────────────────────

export const storage = {
  /** Load tasks. Returns null if nothing is stored yet. */
  load() {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (err) {
      console.error("[storage] load failed:", err);
      return null;
    }
  },

  /** Persist the full tasks array. */
  save(tasks) {
    try {
      localStorage.setItem(KEY, JSON.stringify(tasks));
    } catch (err) {
      console.error("[storage] save failed:", err);
    }
  },

  /** Clear all stored tasks. */
  clear() {
    try {
      localStorage.removeItem(KEY);
    } catch (err) {
      console.error("[storage] clear failed:", err);
    }
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// ── Supabase adapter (swap in when ready) ────────────────────────────────────
//
// 1. npm install @supabase/supabase-js
// 2. Create .env:
//      VITE_SUPABASE_URL=https://xxxx.supabase.co
//      VITE_SUPABASE_ANON_KEY=your-anon-key
// 3. Replace the export above with the one below.
//
// import { createClient } from "@supabase/supabase-js";
//
// const supabase = createClient(
//   import.meta.env.VITE_SUPABASE_URL,
//   import.meta.env.VITE_SUPABASE_ANON_KEY
// );
//
// export const storage = {
//   async load() {
//     const { data, error } = await supabase
//       .from("tasks")
//       .select("*")
//       .order("id");
//     if (error) { console.error("[storage] load:", error); return null; }
//     return data;
//   },
//   async save(tasks) {
//     // Upsert full array (simple approach; fine for <1k rows)
//     const { error } = await supabase.from("tasks").upsert(tasks);
//     if (error) console.error("[storage] save:", error);
//   },
//   async clear() {
//     const { error } = await supabase.from("tasks").delete().neq("id", 0);
//     if (error) console.error("[storage] clear:", error);
//   },
// };
// ─────────────────────────────────────────────────────────────────────────────
