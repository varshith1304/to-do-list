import { useMemo, useState } from "react";
import { useTasks } from "../context/TaskContext";
import TaskList from "../components/TaskList";
import { Search } from "../components/Icons";
import { STATUS_META } from "../utils/helpers";

export default function AllTasks() {
  const { tasks } = useTasks();
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const filteredTasks = useMemo(() => {
    return tasks
      .filter((t) => (filterStatus === "all" ? true : t.status === filterStatus))
      .filter((t) => {
        const q = search.trim().toLowerCase();
        if (!q) return true;
        return t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q);
      })
      .sort((a, b) => b.updatedAt - a.updatedAt);
  }, [tasks, search, filterStatus]);

  return (
    <>
      <div className="tf-hero">
        <h2>All Tasks</h2>
        <p>Search, filter, and manage everything on the board.</p>
      </div>

      <div className="tf-toolbar">
        <div className="tf-search">
          <Search size={15} />
          <input placeholder="Search tasks..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="tf-filters">
          {["all", "pending", "in-progress", "completed"].map((s) => (
            <button
              key={s}
              className={`tf-filter-chip ${filterStatus === s ? "active" : ""}`}
              onClick={() => setFilterStatus(s)}
            >
              {s === "all" ? "All" : STATUS_META[s].label}
            </button>
          ))}
        </div>
      </div>

      <TaskList tasks={filteredTasks} />
    </>
  );
}
