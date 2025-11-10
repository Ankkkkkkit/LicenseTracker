import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';

// --- Context and Auth ---
import { AuthProvider, useAuth } from './context/AuthContext';

// --- Layout Components ---
import LoginForm from './components/LoginForm';
import Dashboard from './components/Dashboard';
import HeaderComponent from './components/HeaderComponent';
import FooterComponent from './components/FooterComponent';
import LoginHeader from './components/LoginHeader';

// --- Page Components ---
import UserForm from './components/UserForm';
import DeviceDashboard from './components/DeviceComponents/DeviceDashboard';
import AddDevice from './components/DeviceComponents/AddDevice';
import AssignLicense from './components/AssignmentComponent/AssignLicense';
import DeviceDetails from './components/DeviceComponents/DeviceDetails';
import LicenseDashboard from './components/LicenseComponents/LicenseDashboard';
import LicenseForm from './components/LicenseComponents/LicenseForm';
import VendorDashboard from './components/VendorComponent/VendorDashboard';
import LicenseAssignment from './components/LicenseComponents/LicenseAssignment';
import AlertsDashboard from './components/AlertComponenet/AlertsDashboard';
import ReportsDashboard from './components/ReportComponent/ReportsDashboard';
import AuditLogDashboard from './components/AuditLogComponent/AuditLogDashboard';
import LicenseDetails from './components/LicenseComponents/LicenseDetails';
import AIAssistantDashboard from './components/AIComponent/AIAssistantDashboard';
import UserManagementDashboard from './components/UserManagementDashboard';
// --- Layout for Authenticated Pages ---
const AppLayout = () => (
  <>
    <HeaderComponent />
    <main className="flex-shrink-0">
      <Outlet /> {/* Nested routes will render here */}
    </main>
    <FooterComponent />
  </>
);

// --- Component to Protect Routes ---
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public Login Route with its own simple header */}
          <Route path="/login" element={<><LoginHeader /><LoginForm /></>} />

          {/* Protected Routes using the main AppLayout */}
          <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/devices" element={<DeviceDashboard />} />
            <Route path="/devices/new" element={<AddDevice />} />
            <Route path="/devices/edit/:id" element={<AddDevice />} />
            <Route path="/devicesdetail/:id" element={<DeviceDetails />} />
            <Route path="/licenses" element={<LicenseDashboard />} />
            <Route path="/licenses/new" element={<LicenseForm />} />
            <Route path="/licenses/edit/:licenseKey" element={<LicenseForm />} />
            <Route path="/licenses/:licenseKey/assignments" element={<LicenseAssignment />} />
            <Route path="/users" element={<UserForm />} />
            <Route path="/assign" element={<AssignLicense />} />
            <Route path="/vendors" element={<VendorDashboard />} />
            <Route path="/alerts" element={<AlertsDashboard />} />
            <Route path="/reports" element={<ReportsDashboard />} />
            <Route path="/audit-logs" element={<AuditLogDashboard />} />
            <Route path="/licenses/details/:licenseKey" element={<LicenseDetails />} />
            <Route path="/ai-assistant" element={<AIAssistantDashboard />} />
            <Route path="/users/manage" element={<UserManagementDashboard />} /> {/* Add the new route */}
            <Route path="/users/edit/:id" element={<UserForm />} />
          </Route>

          {/* Fallback route */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}