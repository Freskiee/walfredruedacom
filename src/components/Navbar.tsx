import React from 'react';

interface NavbarProps {
  isTopbarHidden: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ isTopbarHidden }) => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar navbar-expand-lg main-navbar ${isTopbarHidden ? 'topbar-hidden' : ''}`}>
      <div className="container">
        <a className="navbar-brand" href="#inicio">
          WALFRED RUEDA
          <span className="subtitle">Psiquiatría y Salud Sexual</span>
        </a>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto me-4">
            <li className="nav-item">
              <button className="nav-link btn btn-link" onClick={() => scrollToSection('inicio')}>
                Inicio
              </button>
            </li>
            <li className="nav-item">
              <button className="nav-link btn btn-link" onClick={() => scrollToSection('sobre')}>
                Sobre mí
              </button>
            </li>
            <li className="nav-item">
              <button className="nav-link btn btn-link" onClick={() => scrollToSection('servicios')}>
                Servicios
              </button>
            </li>
            <li className="nav-item">
              <button className="nav-link btn btn-link" onClick={() => scrollToSection('entrevistas')}>
                Entrevistas
              </button>
            </li>
            <li className="nav-item">
              <button className="nav-link btn btn-link" onClick={() => scrollToSection('contacto')}>
                Contacto
              </button>
            </li>
          </ul>
          <a 
            href="https://wa.me/5215512999642" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Agendar cita
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;