import React, { useState } from 'react';
import './sidebar.scss';
import { Link } from 'react-router-dom';

function Sidebar() {
  const [activePage, setActivePage] = useState('/dashboard'); // default

  const handleClick = (path) => {
    setActivePage(path); // update active page when clicked
  };

  return (
    <div className="sidebar-container">
      <div className="sidebar-menu">
        <Link
          to="/dashboard"
          className={`sidebar-menu-item ${activePage === "/dashboard" ? "active" : ""}`}
          onClick={() => handleClick("/dashboard")}
        >
          <img src="/assets/dashboard.png" alt="Dashboard" className="sidebar-icon" />
          Dashboard
        </Link>

        <Link
          to="/reports"
          className={`sidebar-menu-item ${activePage === "/reports" ? "active" : ""}`}
          onClick={() => handleClick("/reports")}
        >
          <img src="/assets/reports.png" alt="Reports" className="sidebar-icon" />
          Reports
        </Link>

        <Link
          to="/department"
          className={`sidebar-menu-item ${activePage === "/department" ? "active" : ""}`}
          onClick={() => handleClick("/department")}
        >
          <img src="/assets/department.png" alt="Department" className="sidebar-icon" />
          Department
        </Link>

        <Link
          to="/analytics"
          className={`sidebar-menu-item ${activePage === "/analytics" ? "active" : ""}`}
          onClick={() => handleClick("/analytics")}
        >
          <img src="/assets/analytics.png" alt="Analytics" className="sidebar-icon" />
          Analytics
        </Link>

        <Link
          to="/alerts"
          className={`sidebar-menu-item ${activePage === "/alerts" ? "active" : ""}`}
          onClick={() => handleClick("/alerts")}
        >
          <img src="/assets/alerts.png" alt="Alerts & Logs" className="sidebar-icon" />
          Alerts & Logs
        </Link>

        <Link
          to="/settings"
          className={`sidebar-menu-item ${activePage === "/settings" ? "active" : ""}`}
          onClick={() => handleClick("/settings")}
        >
          <img src="/assets/settings.png" alt="Settings" className="sidebar-icon" />
          Settings
        </Link>
      </div>
    </div>
  );
}

export default Sidebar;