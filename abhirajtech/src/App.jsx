import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import ScrollToTop from './components/common/ScrollToTop';
import PopupInquiry from './components/PopupInquiry';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ProjectsPage from './pages/ProjectsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import BlogPage from './pages/BlogPage';
import CareerPage from './pages/CareerPage';
import TeamPage from './pages/TeamPage';
import FAQPage from './pages/FAQPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import SitemapPage from './pages/SitemapPage';

// Admin Imports
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import './App.css';

function App() {
  // State for admin authentication
  const [token, setToken] = useState(localStorage.getItem('adminToken'));

  return (
    <Router>
      <ScrollToTop />
      <div className="App">
        {/* Only show Navbar and Footer on non-admin routes */}
        <Routes>
          {/* Admin Routes - No Navbar/Footer */}
          <Route path="/admin/login" element={
            <>
              <AdminLogin setToken={setToken} />
            </>
          } />
          
          <Route path="/admin/*" element={
            token ? (
              <AdminDashboard token={token} setToken={setToken} />
            ) : (
              <Navigate to="/admin/login" replace />
            )
          } />
          
          {/* Public Routes - With Navbar and Footer */}
          <Route path="/*" element={
            <>
              <Navbar />
              <AnimatePresence mode="wait">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/services" element={<ServicesPage />} />
                  <Route path="/projects" element={<ProjectsPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/blog" element={<BlogPage />} />
                  <Route path="/careers" element={<CareerPage />} />
                  <Route path="/team" element={<TeamPage />} />
                  <Route path="/faq" element={<FAQPage />} />
                  <Route path="/privacy" element={<PrivacyPage />} />
                  <Route path="/terms" element={<TermsPage />} />
                  <Route path="/sitemap" element={<SitemapPage />} />
                </Routes>
              </AnimatePresence>
              <Footer />
              {/* Popup Inquiry - Only shows on public pages */}
              <PopupInquiry />
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;