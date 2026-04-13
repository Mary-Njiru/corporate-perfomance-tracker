// AllTasksTab — "All Tasks" page: filter toolbar + full task table.
// All filter state lives in useTasks (passed as props from App).

import TaskTable from "./TaskTable.jsx";

export default function AllTasksTab({
  filteredTasks,
  onEditTask,
  onToggleDone,
  onAddTask,
  filterStatus, setFilterStatus,
  filterPie,    setFilterPie,
  filterQ,      setFilterQ,
}) {
  return (
    <TaskTable
      tasks={filteredTasks}
      onEditTask={onEditTask}
      onToggleDone={onToggleDone}
      onAddTask={onAddTask}
      showToolbar
      filterStatus={filterStatus} setFilterStatus={setFilterStatus}
      filterPie={filterPie}       setFilterPie={setFilterPie}
      filterQ={filterQ}           setFilterQ={setFilterQ}
    />
  );
}
