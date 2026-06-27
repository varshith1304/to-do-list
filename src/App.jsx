import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import AllTasks from "./pages/AllTasks";
import AddEditTask from "./pages/AddEditTask";

export default function App() {
  return (
    <div className="tf-app">
      <Header />
      <main className="tf-main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tasks" element={<AllTasks />} />
          <Route path="/tasks/new" element={<AddEditTask />} />
          <Route path="/tasks/:id/edit" element={<AddEditTask />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
