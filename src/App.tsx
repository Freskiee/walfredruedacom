import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/js/bootstrap.bundle.min';

import Topbar from './components/Topbar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Specialties from './components/Specialties';
import About from './components/About';
import Services from './components/Services';
import Videos from './components/Videos';
import InfoStrip from './components/InfoStrip';
import ContactLocations from './components/ContactLocations';
import ChatWidget from './components/ChatWidget';
import Footer from './components/Footer';

function App() {
  const [isTopbarHidden, setIsTopbarHidden] = useState(false);
  let lastScrollY = 0;

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down
        setIsTopbarHidden(true);
      } else {
        // Scrolling up
        setIsTopbarHidden(false);
      }
      
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <Topbar isHidden={isTopbarHidden} />
      <Navbar isTopbarHidden={isTopbarHidden} />
      <main>
        <Hero />
        <Specialties />
        <About />
        <Services />
        <Videos />
        <InfoStrip />
        <ContactLocations />
      </main>
      <Footer />
      <ChatWidget />
      
      {/* Mobile sticky button */}
      <div className="mobile-sticky-btn d-lg-none">
        <a 
          href="https://wa.me/5215512999642" 
          target="_blank" 
          rel="noopener noreferrer"
          className="btn btn-primary"
        >
          <i className="bi bi-calendar-plus me-2"></i>
          Agendar
        </a>
      </div>
    </>
  );
}

export default App;