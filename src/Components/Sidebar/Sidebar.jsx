import { NavLink } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => (
  <aside className="dash-sidebar">
    <nav>
      <ul>
        <li>
          <NavLink
            end
            to=""
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="favorites"
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            Favorite
          </NavLink>
        </li>
        <li>
          <NavLink
            to="settings"
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            Settings
          </NavLink>
        </li>
      </ul>
    </nav>
  </aside>
);

export default Sidebar;
