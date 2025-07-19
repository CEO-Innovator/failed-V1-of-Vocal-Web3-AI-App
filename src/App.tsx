import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { initializeGSAP } from './utils/gsap-config';
import { HomePage } from './pages/HomePage';
import { DashboardPage } from './pages/DashboardPage';
import { AdminPage } from './pages/AdminPage';
import './styles/horizontal-scroll.css';

/**
 * Main App component - Multi-page application with routing
 * Why: Enables navigation between home, dashboard, and admin pages
 * How: React Router with GSAP initialization
 */
function App() {
  const [gsapReady, setGsapReady] = useState(false);

  useEffect(() => {
    const initializeApp = async () => {
      try {
        await initializeGSAP();
        setGsapReady(true);
      } catch (error) {
        console.error('Failed to initialize GSAP:', error);
        // Still allow app to load even if GSAP fails
        setGsapReady(true);
      }
    };

    initializeApp();
  }, []);

  // Show loading screen while GSAP initializes
  if (!gsapReady) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        fontSize: '18px',
        fontFamily: 'Arial, sans-serif'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ marginBottom: '20px' }}>🚀 Initializing High-FPS Engine...</div>
          <div style={{ 
            width: '200px', 
            height: '4px', 
            background: 'rgba(255,255,255,0.3)', 
            borderRadius: '2px',
            overflow: 'hidden'
          }}>
            <div style={{
              width: '100%',
              height: '100%',
              background: 'linear-gradient(90deg, transparent, white, transparent)',
              animation: 'loading 1.5s infinite'
            }}></div>
          </div>
          <style>{`
            @keyframes loading {
              0% { transform: translateX(-100%); }
              100% { transform: translateX(100%); }
            }
          `}</style>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black text-white min-h-screen">
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;