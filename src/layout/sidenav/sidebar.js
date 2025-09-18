import React from 'react';
import './sidebar.scss';
import { Link } from 'react-router-dom';

function Sidebar() {
  return (
    <div className="sidebar-container">
      {/* Sidebar Menu */}
      <div className="sidebar-menu">
        <Link to="/dashboard" className="sidebar-menu-item active-page">
          🏠 Dashboard
        </Link>

        <Link to="/reports" className="sidebar-menu-item">
          📑 Reports
        </Link>

        <Link to="/department" className="sidebar-menu-item">
          🏢 Department
        </Link>

        <Link to="/analytics" className="sidebar-menu-item">
          📊 Analytics
        </Link>

        <Link to="/alerts" className="sidebar-menu-item">
          🔔 Alerts & Logs
        </Link>

        <Link to="/settings" className="sidebar-menu-item">
          ⚙️ Settings
        </Link>
      </div>
    </div>
  );
}

export default Sidebar;