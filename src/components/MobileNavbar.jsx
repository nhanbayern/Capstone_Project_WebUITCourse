import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleSidebar } from "../features/ui/uiSlice";

function MobileNavbar() {
  const dispatch = useDispatch();
  const role = useSelector((state) => state.auth.role);

  return (
    <div className="mobile-navbar">
      <div className="mobile-navbar-content">
        <h2>NexSales</h2>
        <button
          className="hamburger"
          onClick={() => dispatch(toggleSidebar())}
          aria-label="Toggle menu"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M3 12h18M3 6h18M3 18h18" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default MobileNavbar;
