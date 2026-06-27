import { NavLink, Link } from "react-router-dom";
import { ListChecks, LayoutDashboard, ListTodo, Plus } from "./Icons";

export default function Header() {
  return (
    <header className="tf-header">
      <div className="tf-brand">
        <div className="tf-brand-icon">
          <ListChecks size={19} />
        </div>
        <div>
          <h1>TaskFlow</h1>
          <span>Plan it. Track it. Ship it.</span>
        </div>
      </div>

      <nav className="tf-nav">
        <NavLink to="/" end className={({ isActive }) => `tf-nav-btn ${isActive ? "active" : ""}`}>
          <LayoutDashboard size={15} /> Dashboard
        </NavLink>
        <NavLink to="/tasks" className={({ isActive }) => `tf-nav-btn ${isActive ? "active" : ""}`}>
          <ListTodo size={15} /> All Tasks
        </NavLink>
      </nav>

      <Link to="/tasks/new" className="tf-add-btn">
        <Plus size={16} /> New Task
      </Link>
    </header>
  );
}
