import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/shared/Layout';
import { Suspense, lazy, useEffect } from 'react';
import { initializeGSAP } from './utils/gsap-config';
import './styles/horizontal-scroll.css';

const HomePage = lazy(() => import('./pages/HomePage').then(module => ({ default: module.HomePage })));
const DashboardPage = lazy(() => import('./pages/DashboardPage').then(module => ({ default: module.DashboardPage })));
const FeaturesPage = lazy(() => import('./pages/FeaturesPage').then(module => ({ default: module.FeaturesPage })));
const SolutionsPage = lazy(() => import('./pages/SolutionsPage').then(module => ({ default: module.SolutionsPage })));
const HowItWorksPage = lazy(() => import('./pages/HowItWorksPage').then(module => ({ default: module.HowItWorksPage })));

function App() {
  // Initialize GSAP plugins on app startup
  useEffect(() => {
    initializeGSAP();
  }, []);

  return (
    <Router>
      <Routes>
        {/* All routes with layout - no authentication required */}
        <Route path="/*" element={
          <Layout>
            <Routes>
              <Route path="/" element={<Suspense fallback={<div>Loading...</div>}><HomePage /></Suspense>} />
              <Route path="/features" element={<Suspense fallback={<div>Loading...</div>}><FeaturesPage /></Suspense>} />
              <Route path="/solutions" element={<Suspense fallback={<div>Loading...</div>}><SolutionsPage /></Suspense>} />
              <Route path="/how-it-works" element={<Suspense fallback={<div>Loading...</div>}><HowItWorksPage /></Suspense>} />
              <Route path="/dashboard" element={<Suspense fallback={<div>Loading...</div>}><DashboardPage /></Suspense>} />
            </Routes>
          </Layout>
        } />
      </Routes>
    </Router>
  );
}

export default App;