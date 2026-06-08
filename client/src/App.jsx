import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import AIProducts from './pages/AIProducts';
import Portfolio from './pages/Portfolio';
import Internships from './pages/Internships';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import Admin from './pages/Admin';

// ScrollToTop restorer to reset scroll state on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      
      {/* Space Theme Background Layers */}
      <div className="space-background"></div>
      <div className="starry-overlay"></div>
      <div className="cyber-grid"></div>
      
      <div className="app-layout">
        <Navbar />
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/ai-products" element={<AIProducts />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/internships" element={<Internships />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;
