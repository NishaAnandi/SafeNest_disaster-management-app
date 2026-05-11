import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import './App.css';

// Pages
import Landing from './pages/Landing';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import IDCardForm from './pages/IDCardForm';
import Dashboard from './pages/Dashboard';
import Volunteers from './pages/Volunteers'; // ADDED: The Gateway Page
import VolunteerRegister from './pages/VolunteerRegister';
import NeedVolunteer from './pages/NeedVolunteer';
import Alerts from './pages/Alerts';
import EmergencyInfo from './pages/EmergencyInfo'; 

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading-screen">Loading...</div>;
  return user ? children : <Navigate to="/signin" />;
};

function App() {
  return (
    <div className="App">
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/alerts" element={<Alerts />} />
        <Route path="/info/:type" element={<EmergencyInfo />} />

        {/* Protected Routes */}
        <Route path="/id-card-form" element={
          <ProtectedRoute><IDCardForm /></ProtectedRoute>
        } />
        
        <Route path="/dashboard" element={
          <ProtectedRoute><Dashboard /></ProtectedRoute>
        } />

        {/* ADDED: The main Volunteers choice page */}
        <Route path="/volunteers" element={
          <ProtectedRoute><Volunteers /></ProtectedRoute>
        } />

        <Route path="/volunteer-register" element={
          <ProtectedRoute><VolunteerRegister /></ProtectedRoute>
        } />
        
        <Route path="/need-volunteer" element={
          <ProtectedRoute><NeedVolunteer /></ProtectedRoute>
        } />
      </Routes>
    </div>
  );
}

export default App;