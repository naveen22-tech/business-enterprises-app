import  { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import DashboardLayout from './components/DashboardLayout';
import HomeSection from './components/HomeSection';
import EmployeesSection from './components/EmployeesSection';
import './App.css';

const ProtectedRoute = ({ children }) => {
  return localStorage.getItem('username') ? children : <Navigate to="/" replace />;
};

export default function App() {
  const [mediaBg, setMediaBg] = useState(null);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <DashboardLayout mediaBg={mediaBg} />
          </ProtectedRoute>
        }>
          <Route index element={<Navigate to="/dashboard/home" replace />} />
          <Route path="home" element={<HomeSection mediaBg={mediaBg} setMediaBg={setMediaBg} />} />
          <Route path="employees" element={<EmployeesSection hasMedia={!!mediaBg} />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}