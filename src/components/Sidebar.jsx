import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";
import { closeSidebar } from "../features/ui/uiSlice";
import { toast } from "react-toastify";

function Sidebar({ isOpen, isMobile }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const role = useSelector((state) => state.auth.role);

  const handleLogout = () => {
    dispatch(logout());
    toast.info("Logged out successfully");
    navigate("/login");
  };

  const handleLinkClick = () => {
    if (isMobile) {
      dispatch(closeSidebar());
    }
  };

  return (
    <aside
      className={`sidebar ${isMobile && !isOpen ? "mobile-hidden" : ""} ${
        isMobile && isOpen ? "mobile-open" : ""
      }`}
    >
      <div className="sidebar-header">
        <h2>NexSales</h2>
        <p
          style={{
            fontSize: "0.875rem",
            color: "#6b7280",
            marginTop: "0.25rem",
          }}
        >
          {role === "admin" ? "Administrator" : "User"}
        </p>
      </div>

      <nav>
        <ul className="sidebar-nav">
          {role === "admin" ? (
            <>
              <li>
                <NavLink
                  to="/admin/dashboard"
                  className={({ isActive }) => (isActive ? "active" : "")}
                  onClick={handleLinkClick}
                >
                  📦 Inventory
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/admin/analytics"
                  className={({ isActive }) => (isActive ? "active" : "")}
                  onClick={handleLinkClick}
                >
                  📊 Analytics
                </NavLink>
              </li>
            </>
          ) : (
            <li>
              <NavLink
                to="/user/products"
                className={({ isActive }) => (isActive ? "active" : "")}
                onClick={handleLinkClick}
              >
                📦 Product Catalog
              </NavLink>
            </li>
          )}
        </ul>
      </nav>

      <div
        style={{
          position: "absolute",
          bottom: "1.5rem",
          left: 0,
          right: 0,
          padding: "0 1.5rem",
        }}
      >
        <button
          onClick={handleLogout}
          className="btn-danger"
          style={{ width: "100%" }}
        >
          🚪 Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
