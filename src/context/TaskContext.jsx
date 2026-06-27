import { createContext, useContext, useEffect, useState } from "react";
import { seedTasks } from "../data/seedTasks";
import { STATUS_ORDER } from "../utils/helpers";

const STORAGE_KEY = "taskflow_tasks";
const TaskContext = createContext(null);

function loadInitialTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (err) {
    console.warn("Could not read saved tasks, falling back to seed data.", err);
  }
  return seedTasks;
}

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(loadInitialTasks);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (err) {
      console.warn("Could not save tasks to localStorage.", err);
    }
  }, [tasks]);

  function addTask(data) {
    const now = Date.now();
    setTasks((prev) => [
      ...prev,
      { id: `t${now}-${Math.floor(Math.random() * 1000)}`, ...data, createdAt: now, updatedAt: now },
    ]);
  }

  function updateTask(id, data) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...data, updatedAt: Date.now() } : t)));
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function cycleStatus(id) {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const next = STATUS_ORDER[(STATUS_ORDER.indexOf(t.status) + 1) % STATUS_ORDER.length];
        return { ...t, status: next, updatedAt: Date.now() };
      })
    );
  }

  function getTask(id) {
    return tasks.find((t) => t.id === id) || null;
  }

  const value = { tasks, addTask, updateTask, deleteTask, cycleStatus, getTask };
  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error("useTasks must be used inside a <TaskProvider>");
  return ctx;
}
