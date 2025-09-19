import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Main from './layout/main/main';
import DashboardPage from './page/dashboard-page/dashboardPage';
import ReportsPage from './page/reports-page/reportsPage';
import DepartmentPage from './page/department-page/departmentPage';
import AnalyticsPage from './page/analytics-page/analyticsPage';
import AlertsnLogPage from './page/alertsnlog-page/alertsnlogPage';
import SettingsPage from './page/settings-page/settingsPage';
import LoginPage from './page/auth/loginPage';

function App() {
  // simulate login check from localStorage
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          {/* Login route */}
          <Route path="/login" element={isLoggedIn ? <Navigate to="/dashboard" /> : <LoginPage />} />

          {/* Protected routes (only if logged in) */}
          {isLoggedIn ? (
            <Route path="/" element={<Main />}>
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="reports" element={<ReportsPage />} />
              <Route path="department" element={<DepartmentPage />} />
              <Route path="analytics" element={<AnalyticsPage />} />
              <Route path="alerts" element={<AlertsnLogPage />} />
              <Route path="settings" element={<SettingsPage />} />
              <Route index element={<Navigate to="/dashboard" />} /> {/* default inside Main */}
            </Route>
          ) : (
            // if not logged in, redirect everything to login
            <Route path="*" element={<Navigate to="/login" />} />
          )}
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;