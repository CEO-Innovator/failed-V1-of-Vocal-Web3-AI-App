import React, { useEffect } from 'react';
import { initializeGSAP } from './utils/gsap-config';
import { HomePage } from './pages/HomePage';
import './styles/horizontal-scroll.css';

/**
 * Main App component - Single-page application
 * Why: Renders the home page with integrated solutions content
 * How: GSAP initialization with HomePage component
 */
function App() {
  useEffect(() => {
    // Initialize GSAP in background without blocking UI
    const initializeApp = async () => {
      try {
        await initializeGSAP();
        console.log('✅ GSAP initialized successfully');
      } catch (error) {
        console.error('Failed to initialize GSAP:', error);
        // App continues to work even if GSAP fails
      }
    };

    initializeApp();
  }, []);

  // Render immediately - no loading screen
  return (
    <div className="bg-black text-white min-h-screen">
      <HomePage />
    </div>
  );
}

export default App;