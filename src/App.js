import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Layout from './components/Layout/Layout';

// Import our new hook and components
import { useAuth } from './context/AuthContext';
import RoleProtectedRoute from './components/RoleProtectedRoute/RoleProtectedRoute';

// Import Pages
import LoginPage from './pages/LoginPage/LoginPage';
import SignUpPage from './pages/SignUpPage/SignUpPage';
import DashboardPage from './pages/Dashboard/DashboardPage';
import EventsPage from './pages/EventsPage/EventsPage';
import SchedulesPage from './pages/SchedulesPage/SchedulesPage';
import AnnouncementsPage from './pages/AnnouncementsPage/AnnouncementsPage';
import ProfilePage from './pages/Profile/ProfilePage';
import UnauthorizedPage from './pages/Unauthorized/UnauthorizedPage';

// Import NEW Admin Pages
import ManageEvents from './pages/Admin/ManageEvents';
import ManageUsers from './pages/Admin/ManageUsers';

function App() {
  // Get auth state AND functions from our new context
  const { isAuthenticated, logout } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        {/* --- PRE-LOGIN ROUTES --- */}
        {/* We no longer pass 'onLogin' prop from App */}
        <Route
          path="/"
          element={
            !isAuthenticated ? <LoginPage /> : <Navigate to="/dashboard" replace />
          }
        />
        <Route
          path="/signup"
          element={
            !isAuthenticated ? <SignUpPage /> : <Navigate to="/dashboard" replace />
          }
        />

        {/* --- POST-LOGIN (PROTECTED) ROUTES --- */}
        <Route
          element={
            <RoleProtectedRoute allowedRoles={['student', 'professor', 'qa', 'admin']}>
              <Layout onLogout={logout} />
            </RoleProtectedRoute>
          }
        >
          {/* Student/Main Routes */}
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/schedules" element={<SchedulesPage />} />
          <Route path="/announcements" element={<AnnouncementsPage />} />
          <Route path="/profile" element={<ProfilePage />} />

          {/* --- ADMIN & PROFESSOR ROUTES --- */}
          {/* These routes are also inside the main Layout */}
          <Route
            path="/admin/events"
            element={
              <RoleProtectedRoute allowedRoles={['admin', 'professor']}>
                <ManageEvents />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <RoleProtectedRoute allowedRoles={['admin']}>
                <ManageUsers />
              </RoleProtectedRoute>
            }
          />
        </Route>

        {/* --- OTHER ROUTES --- */}
        <Route path="/unauthorized" element={<UnauthorizedPage />} />
        <Route path="*" element={<h1>404: Page Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;