import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import Sidebar from "./Sidebar";
import MobileNavbar from "./MobileNavbar";
import { closeSidebar } from "../features/ui/uiSlice";

function DashboardLayout() {
  const dispatch = useDispatch();
  const sidebarOpen = useSelector((state) => state.ui.sidebarOpen);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) {
        dispatch(closeSidebar());
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [dispatch]);

  return (
    <div className="app-container">
      <Sidebar isOpen={sidebarOpen} isMobile={isMobile} />
      <div
        className={`main-content ${
          !sidebarOpen || isMobile ? "sidebar-closed" : ""
        }`}
      >
        <MobileNavbar />
        <div className="p-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default DashboardLayout;
