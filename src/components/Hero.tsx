import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="inicio" className="hero">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <h1>
              Psiquiatría con 
              <span className="text-brand"> calidez humana</span>
            </h1>
            <p className="lead">
              Espacio seguro para adultos en búsqueda de salud mental y sexual. 
              Tratamiento integral que combina escucha empática y medicina basada en evidencia.
            </p>
            <div className="d-flex gap-3 flex-wrap">
              <a 
                href="https://wa.me/5215512999642" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <i className="bi bi-calendar-plus me-2"></i>
                Agendar cita
              </a>
              <a 
                href="https://wa.me/5215512999642" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-outline-primary"
              >
                <i className="bi bi-whatsapp me-2"></i>
                WhatsApp
              </a>
            </div>
            <div className="hero-badges">
              <span className="badge-custom">
                <i className="bi bi-shield-check me-2"></i>
                Céd. Prof. 3238649
              </span>
              <span className="badge-custom">
                <i className="bi bi-lock me-2"></i>
                Confidencialidad absoluta
              </span>
            </div>
          </div>
          <div className="col-lg-6 mt-5 mt-lg-0">
            <div className="hero-image">
              <img 
                src="images/drWalter.png" 
                alt="Dr. Walfred Rueda - Especialista en Psiquiatría y Salud Sexual"
                className="img-fluid"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;