import { NavLink } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Sidebar() {

    const {
  sidebarOpen,
  setSidebarOpen
} = useApp();
  return (
   <aside
  className={
    sidebarOpen
      ? "sidebar open"
      : "sidebar"
  }
>

      <div className="sidebar-logo">
        <div className="logo-row">

          <div className="logo-icon">
            🌱
          </div>

          <div className="logo-text">
            <div className="brand">
              DeepAgroEnsemble
            </div>

            <div className="tagline">
              Precision Weed Detection System
            </div>
          </div>

        </div>
      </div>

      <div className="nav-section">Main</div>

      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive ? "nav-item active" : "nav-item"
        }
      >
        Dashboard
      </NavLink>

      <NavLink
        to="/upload-image"
        className={({ isActive }) =>
          isActive ? "nav-item active" : "nav-item"
        }
      >
        Upload Image
      </NavLink>

      <NavLink
        to="/detection-result"
        className={({ isActive }) =>
          isActive ? "nav-item active" : "nav-item"
        }
      >
        Detection Result
      </NavLink>

      <div className="nav-section">
        Analytics
      </div>

      <NavLink
        to="/field-monitoring"
        className="nav-item"
      >
        Field Monitoring
      </NavLink>

      <NavLink
        to="/reports"
        className="nav-item"
      >
        Reports & Analytics
      </NavLink>

      <NavLink
        to="/dataset"
        className="nav-item"
      >
        Dataset Management
      </NavLink>

      <NavLink
        to="/performance"
        className="nav-item"
      >
        Model Performance
      </NavLink>

      <div className="nav-section">
        System
      </div>

      <NavLink
        to="/alerts"
        className="nav-item"
      >
        Alerts & Notifications
      </NavLink>

      <NavLink
        to="/users"
        className="nav-item"
      >
        User Management
      </NavLink>

      <NavLink
        to="/settings"
        className="nav-item"
      >
        Settings
      </NavLink>

      <NavLink
        to="/logout"
        className="nav-item"
      >
        Logout
      </NavLink>
      <button
className="hamburger"
onClick={() =>
setSidebarOpen(!sidebarOpen)
}
>
☰
</button>

    </aside>
  );
}