export const STATUS_META = {
  pending: { label: "Pending", color: "#5B6270", bg: "#EEF0F4" },
  "in-progress": { label: "In Progress", color: "#C9791E", bg: "#FCE9CC" },
  completed: { label: "Completed", color: "#1F8A53", bg: "#DCF3E5" },
};

export const PRIORITY_META = {
  low: { label: "Low", color: "#5B6270" },
  medium: { label: "Medium", color: "#C9791E" },
  high: { label: "High", color: "#D14B3B" },
};

export const STATUS_ORDER = ["pending", "in-progress", "completed"];

// Builds a "YYYY-MM-DDTHH:mm" string in LOCAL time (matches <input type="datetime-local">)
// without the UTC round-trip that toISOString() would introduce.
export function isoInDays(days, hour = 17) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(hour, 0, 0, 0);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function timeAgo(ts) {
  const diff = Math.max(0, Date.now() - ts);
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export function formatDue(dueDate) {
  if (!dueDate) return null;
  const d = new Date(dueDate);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
}

export function isOverdue(task) {
  if (!task.dueDate || task.status === "completed") return false;
  const d = new Date(task.dueDate);
  return !Number.isNaN(d.getTime()) && d.getTime() < Date.now();
}
