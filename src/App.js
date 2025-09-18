import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Main from './layout/main/main';
import DashboardPage from './page/dashboard-page/dashboardPage';
import ReportsPage from './page/reports-page/reportsPage';
import DepartmentPage from './page/department-page/departmentPage';
import AnalyticsPage from './page/analytics-page/analyticsPage';
import AlertsnLogPage from './page/alertsnlog-page/alertsnlogPage';
import SettingsPage from './page/settings-page/settingsPage';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          {/* Layout wrapper */}
          <Route path='/' element={<Main />}>
            {/* Nested routes */}
            <Route path='dashboard' element={<DashboardPage />} />
            <Route path='reports' element={<ReportsPage />} />
            <Route path='department' element={<DepartmentPage />} />
            <Route path='analytics' element={<AnalyticsPage />} />
            <Route path='alerts' element={<AlertsnLogPage />} />
            <Route path='settings' element={<SettingsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;