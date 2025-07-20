import { useEffect } from 'react';
import { initializeGSAP } from './utils/gsap-config';
import { HomePage } from './pages/HomePage';
import './styles/horizontal-scroll.css';

/**
 * Main App component - simplified single page application
 * Why: Focuses on the main HomePage with clean navigation
 * How: GSAP initialization with direct HomePage rendering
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

  // Render HomePage directly
  return (
    <div className="bg-black text-white min-h-screen">
      <HomePage />
    </div>
  );
}

export default App;