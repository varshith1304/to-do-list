# TaskFlow

A small MERN-style todo/task tracker — this repo is the **frontend only** (React + Vite + React Router). It runs completely on its own with in-browser storage, and is structured so a real Express/MongoDB API can be dropped in later without touching the UI.

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

```bash
npm run build     # production build into dist/
npm run preview   # preview the production build locally
```

## Project structure

```
taskflow-app/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx              # entry point, wraps the app in Router + TaskProvider
    ├── App.jsx                # routes: "/", "/tasks", "/tasks/new", "/tasks/:id/edit"
    ├── index.css              # all styling, design tokens as CSS variables
    ├── context/
    │   └── TaskContext.jsx    # holds tasks in state, persists to localStorage, CRUD functions
    ├── data/
    │   └── seedTasks.js       # sample tasks shown the first time the app runs
    ├── utils/
    │   └── helpers.js         # status/priority lookup tables, date formatting
    ├── components/
    │   ├── Icons.jsx          # hand-drawn SVG icon set (no icon library dependency)
    │   ├── Header.jsx
    │   ├── StatCard.jsx
    │   ├── TaskCard.jsx
    │   └── TaskList.jsx
    └── pages/
        ├── Dashboard.jsx      # stats + recently updated tasks
        ├── AllTasks.jsx       # search + filter + full task list
        └── AddEditTask.jsx    # one page, used for both creating and editing a task
```

## Data and persistence

Tasks live in React Context (`src/context/TaskContext.jsx`) and are saved to the browser's `localStorage` on every change, so your tasks survive a page refresh. There's no backend call yet — everything is local.

## Wiring up a real MERN backend later

Swap the four functions in `TaskContext.jsx` (`addTask`, `updateTask`, `deleteTask`, and the initial `loadInitialTasks`) to call your Express API instead of updating local state directly, e.g.:

```
GET    /api/tasks          → load tasks on mount
POST   /api/tasks          → addTask
PUT    /api/tasks/:id      → updateTask
DELETE /api/tasks/:id      → deleteTask
```

None of the pages or components need to change — they only call the functions exposed by `useTasks()`.

## Task fields

Each task has: `title`, `description`, `priority` (`low` / `medium` / `high`), `status` (`pending` / `in-progress` / `completed`), `dueDate` (optional deadline, shown with an "Overdue" flag once it passes), `createdAt`, `updatedAt`.
