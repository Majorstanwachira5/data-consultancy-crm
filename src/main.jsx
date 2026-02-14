import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './styles.css'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import Resources from './pages/Resources'
import Certifications from './pages/Certifications'
import ContentManager from './pages/ContentManager'
import AnalyticsPage from './pages/AnalyticsPage'
import { isAuthenticated } from './utils/auth'
import Layout from './components/Layout'
import Header from './components/Header'

// A wrapper component for authenticated routes that includes the Header
function AuthenticatedLayout({ children }) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" />;
  }
  return (
    <>
      <Header />
      {children}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected routes wrapped in Layout */}
        <Route path="/" element={<AuthenticatedLayout><Layout><Dashboard /></Layout></AuthenticatedLayout>} />
        <Route path="/resources" element={<AuthenticatedLayout><Layout><Resources /></Layout></AuthenticatedLayout>} />
        <Route path="/certifications" element={<AuthenticatedLayout><Layout><Certifications /></Layout></AuthenticatedLayout>} />
        <Route path="/content" element={<AuthenticatedLayout><Layout><ContentManager /></Layout></AuthenticatedLayout>} />
        <Route path="/analytics" element={<AuthenticatedLayout><Layout><AnalyticsPage /></Layout></AuthenticatedLayout>} />

        {/* Fallback for unknown paths */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<App />)