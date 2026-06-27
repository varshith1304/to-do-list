import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useTasks } from "../context/TaskContext";
import StatCard from "../components/StatCard";
import TaskList from "../components/TaskList";
import { STATUS_META } from "../utils/helpers";
import { ListTodo, Circle, Clock, CheckCircle2, ArrowRight } from "../components/Icons";

export default function Dashboard() {
  const { tasks } = useTasks();

  const stats = useMemo(
    () => ({
      total: tasks.length,
      pending: tasks.filter((t) => t.status === "pending").length,
      inProgress: tasks.filter((t) => t.status === "in-progress").length,
      completed: tasks.filter((t) => t.status === "completed").length,
    }),
    [tasks]
  );

  const recentTasks = useMemo(() => [...tasks].sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 5), [tasks]);

  return (
    <>
      <div className="tf-hero">
        <h2>Welcome back</h2>
        <p>Here's where things stand across your board.</p>
      </div>

      <div className="tf-stats">
        <StatCard label="Total Tasks" value={stats.total} color="var(--primary)" bg="var(--surface-alt)" Icon={ListTodo} />
        <StatCard label="Pending" value={stats.pending} color={STATUS_META.pending.color} bg={STATUS_META.pending.bg} Icon={Circle} />
        <StatCard
          label="In Progress"
          value={stats.inProgress}
          color={STATUS_META["in-progress"].color}
          bg={STATUS_META["in-progress"].bg}
          Icon={Clock}
        />
        <StatCard label="Completed" value={stats.completed} color={STATUS_META.completed.color} bg={STATUS_META.completed.bg} Icon={CheckCircle2} />
      </div>

      <div className="tf-section-head">
        <h3>
          <Clock size={16} /> Recently Updated
        </h3>
        <Link className="tf-link-btn" to="/tasks">
          View All Tasks <ArrowRight size={14} />
        </Link>
      </div>

      <TaskList tasks={recentTasks} />
    </>
  );
}
