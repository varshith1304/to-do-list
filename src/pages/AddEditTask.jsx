import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useTasks } from "../context/TaskContext";

const emptyForm = { title: "", description: "", priority: "medium", status: "pending", dueDate: "" };

export default function AddEditTask() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getTask, addTask, updateTask } = useTasks();
  const editingTask = id ? getTask(id) : null;

  const [form, setForm] = useState(emptyForm);
  const [titleError, setTitleError] = useState(false);

  // Load the task's current values into the form whenever we navigate
  // here in edit mode (or reset to a blank form in add mode).
  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title,
        description: editingTask.description,
        priority: editingTask.priority,
        status: editingTask.status,
        dueDate: editingTask.dueDate || "",
      });
    } else {
      setForm(emptyForm);
    }
    setTitleError(false);
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  function handleSubmit() {
    if (!form.title.trim()) {
      setTitleError(true);
      return;
    }
    const payload = { ...form, title: form.title.trim() };
    if (editingTask) {
      updateTask(editingTask.id, payload);
    } else {
      addTask(payload);
    }
    navigate("/tasks");
  }

  return (
    <div className="tf-page-form">
      <div className="tf-hero">
        <h2>{editingTask ? "Edit Task" : "New Task"}</h2>
        <p>{editingTask ? "Update the details below." : "Add something new to the board."}</p>
      </div>

      <div className="tf-form-card">
        <label>Title</label>
        <input
          autoFocus
          className={titleError ? "tf-input-error" : ""}
          value={form.title}
          onChange={(e) => {
            setForm({ ...form, title: e.target.value });
            if (titleError) setTitleError(false);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSubmit();
          }}
          placeholder="e.g. Write API documentation"
        />
        {titleError && <div className="tf-error-text">Give the task a title before saving.</div>}

        <label>Description</label>
        <textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Optional details..."
        />

        <div className="tf-modal-row">
          <div>
            <label>Priority</label>
            <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <div>
            <label>Status</label>
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        <label>Deadline</label>
        <input type="datetime-local" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />

        <div className="tf-modal-actions">
          <button className="tf-btn-secondary" onClick={() => navigate("/tasks")}>
            Cancel
          </button>
          <button className="tf-btn-primary" onClick={handleSubmit}>
            {editingTask ? "Save Changes" : "Create Task"}
          </button>
        </div>
      </div>
    </div>
  );
}
