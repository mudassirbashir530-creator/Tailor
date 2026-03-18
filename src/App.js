import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/dashboard/Dashboard';
import Customers from './pages/dashboard/Customers';
import DashboardLayout from './components/dashboard/DashboardLayout';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route 
          path="/dashboard" 
          element={
            <DashboardLayout>
              <Dashboard />
            </DashboardLayout>
          }
        />
        <Route 
          path="/customers" 
          element={
            <DashboardLayout>
              <Customers />
            </DashboardLayout>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
