import { Link } from "react-router-dom";
import { Inbox, Plus } from "./Icons";
import TaskCard from "./TaskCard";

export default function TaskList({ tasks }) {
  if (tasks.length === 0) {
    return (
      <div className="tf-empty">
        <Inbox size={30} />
        <h3 style={{ fontSize: "15px" }}>No tasks here</h3>
        <p>Add a task to get the board moving.</p>
        <Link className="tf-add-btn" to="/tasks/new">
          <Plus size={15} /> New Task
        </Link>
      </div>
    );
  }

  return (
    <div className="tf-list">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
}
