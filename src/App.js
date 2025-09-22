import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Main from './layout/main/main';
import DashboardPage from './page/dashboard-page/dashboardPage';
import ReportsPage from './page/reports-page/reportsPage';
import DepartmentPage from './page/department-page/departmentPage';
import AnalyticsPage from './page/analytics-page/analyticsPage';
import AlertsnLogPage from './page/alertsnlog-page/alertsnlogPage';
import SettingsPage from './page/settings-page/settingsPage';
import LoginPage from './page/auth/loginPage';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  useEffect(() => {
    // ✅ Listen for storage updates
    const handleStorageChange = () => {
      setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
    };

    // ✅ Listen for custom "loginStateChanged" event (from LoginPage)
    const handleCustomEvent = () => {
      setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("loginStateChanged", handleCustomEvent);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("loginStateChanged", handleCustomEvent);
    };
  }, []);

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          {/* Login route */}
          <Route
            path="/login"
            element={isLoggedIn ? <Navigate to="/dashboard" /> : <LoginPage />}
          />

          {/* Protected routes */}
          {isLoggedIn ? (
            <Route path="/" element={<Main />}>
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="reports" element={<ReportsPage />} />
              <Route path="department" element={<DepartmentPage />} />
              <Route path="analytics" element={<AnalyticsPage />} />
              <Route path="alerts" element={<AlertsnLogPage />} />
              <Route path="settings" element={<SettingsPage />} />
              <Route index element={<Navigate to="dashboard" />} />
            </Route>
          ) : (
            <Route path="*" element={<Navigate to="/login" />} />
          )}
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;