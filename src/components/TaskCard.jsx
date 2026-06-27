import { useState } from "react";
import { Link } from "react-router-dom";
import { useTasks } from "../context/TaskContext";
import { STATUS_META, PRIORITY_META, formatDue, isOverdue, timeAgo } from "../utils/helpers";
import { Pencil, Trash2, Flag, Calendar, AlertTriangle, Circle, Clock, CheckCircle2 } from "./Icons";

const STATUS_ICONS = { pending: Circle, "in-progress": Clock, completed: CheckCircle2 };

export default function TaskCard({ task }) {
  const { cycleStatus, deleteTask } = useTasks();
  const [confirming, setConfirming] = useState(false);

  const sm = STATUS_META[task.status];
  const pm = PRIORITY_META[task.priority];
  const StatusIcon = STATUS_ICONS[task.status];
  const overdue = isOverdue(task);
  const dueLabel = formatDue(task.dueDate);

  return (
    <div className="tf-card" style={{ "--card-accent": pm.color }}>
      <div className="tf-card-main">
        <button
          className="tf-status-btn"
          style={{ "--pill-bg": sm.bg, "--pill-color": sm.color }}
          title="Click to advance status"
          onClick={() => cycleStatus(task.id)}
        >
          <StatusIcon size={15} />
        </button>

        <div style={{ minWidth: 0 }}>
          <div className="tf-card-title">{task.title}</div>
          {task.description && <div className="tf-card-desc">{task.description}</div>}

          <div className="tf-card-meta">
            <span className="tf-pill" style={{ background: sm.bg, color: sm.color }}>
              {sm.label}
            </span>
            <span className="tf-pill" style={{ background: "#fff", border: `1px solid ${pm.color}33`, color: pm.color }}>
              <Flag size={10} /> {pm.label}
            </span>
            {dueLabel && (
              <span
                className="tf-pill"
                style={{
                  background: overdue ? "#FBE0DB" : "#F7F8FB",
                  color: overdue ? "#D14B3B" : "#5B6270",
                  border: overdue ? "1px solid #F3CCC4" : "1px solid #E2E5EC",
                }}
              >
                {overdue ? <AlertTriangle size={10} /> : <Calendar size={10} />}
                {overdue ? "Overdue · " : "Due "}
                {dueLabel}
              </span>
            )}
            <span className="tf-meta-text">Updated {timeAgo(task.updatedAt)}</span>
          </div>
        </div>
      </div>

      <div className="tf-card-actions">
        <Link className="tf-icon-btn" to={`/tasks/${task.id}/edit`} title="Edit">
          <Pencil size={14} />
        </Link>
        {confirming ? (
          <button className="tf-confirm-btn" onClick={() => deleteTask(task.id)}>
            Confirm?
          </button>
        ) : (
          <button className="tf-icon-btn danger" onClick={() => setConfirming(true)} title="Delete">
            <Trash2 size={14} />
          </button>
        )}
      </div>
    </div>
  );
}
