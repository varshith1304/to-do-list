import { isoInDays } from "../utils/helpers";

export const seedTasks = [
  {
    id: "t1",
    title: "Set up MongoDB Atlas cluster",
    description: "Create the cluster, whitelist IP, and connect via Mongoose.",
    priority: "high",
    status: "completed",
    dueDate: isoInDays(-2),
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 3,
    updatedAt: Date.now() - 1000 * 60 * 60 * 5,
  },
  {
    id: "t2",
    title: "Build /api/tasks CRUD routes",
    description: "Express routes for create, read, update, delete with validation.",
    priority: "high",
    status: "in-progress",
    dueDate: isoInDays(1),
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 2,
    updatedAt: Date.now() - 1000 * 60 * 60 * 2,
  },
  {
    id: "t3",
    title: "Design task card component",
    description: "Status pill, priority flag, edit and delete actions.",
    priority: "medium",
    status: "in-progress",
    dueDate: isoInDays(-1),
    createdAt: Date.now() - 1000 * 60 * 60 * 24,
    updatedAt: Date.now() - 1000 * 60 * 30,
  },
  {
    id: "t4",
    title: "Write README setup instructions",
    description: "",
    priority: "low",
    status: "pending",
    dueDate: "",
    createdAt: Date.now() - 1000 * 60 * 60 * 6,
    updatedAt: Date.now() - 1000 * 60 * 60 * 6,
  },
];
