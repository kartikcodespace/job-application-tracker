
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const menuItems = [
    { name: "Dashboard", path: "/", icon: "◫" },
    { name: "My Applications", path: "/applications", icon: "▤" },
    { name: "Analytics", path: "/analytics", icon: "▥" },
    { name: "Settings", path: "/settings", icon: "⚙" },
  ];

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-logo">J</div>
        <h2>JobTrack</h2>
      </div>

      <div className="sidebar-menu">
        <p className="menu-heading">WORKSPACE</p>

        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `menu-item ${isActive ? "active" : ""}`
            }
          >
            <span className="menu-icon">{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </div>

      <div className="sidebar-profile">
        <div className="profile-avatar">K</div>

        <div className="profile-info">
          <h4>My Workspace</h4>
          <p>Personal Account</p>
        </div>

        <button
          className="logout-button"
          onClick={handleLogout}
          title="Logout"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
