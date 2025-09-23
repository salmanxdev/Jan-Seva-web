import React from "react";
import "./dashboard.css"; // create a css file for styles

const DashboardPage = () => {
  return (
    <div className="dashboard">
      <div className="card blue">
        <h2>Total Report Received</h2>
        <p>10</p>
      </div>

      <div className="card green">
        <h2>Total Report Resolved</h2>
        <p>1</p>
      </div>

      <div className="card yellow">
        <h2>Total Report Pending</h2>
        <p>9</p>
      </div>
    </div>
  );
};

export default DashboardPage;