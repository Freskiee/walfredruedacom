import React from 'react';

const Specialties: React.FC = () => {
  const services = [
    {
      icon: 'bi-brain',
      title: 'Depresión',
      description: 'Tratamiento integral de episodios depresivos con enfoque empático y científico'
    },
    {
      icon: 'bi-heart-pulse',
      title: 'Ansiedad',
      description: 'Manejo especializado de trastornos de ansiedad y crisis de pánico'
    },
    {
      icon: 'bi-person-hearts',
      title: 'Disfunción eréctil',
      description: 'Abordaje médico y psicológico de la disfunción sexual masculina'
    },
    {
      icon: 'bi-people',
      title: 'Terapia de pareja',
      description: 'Orientación especializada para fortalecer vínculos afectivos y sexuales'
    }
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title">Psiquiatría y Salud Sexual</h2>
          <p className="section-subtitle">Psiquiatría con calidez humana y rigor científico:</p>
          <p className="section-description">
            Espacio para adultos en búsqueda de salud mental y sexual. Un enfoque integral que combina 
            la escucha empática, la comprensión humanista y los tratamientos basados en evidencia, 
            para acompañar procesos como depresión, ansiedad, duelo, psicosis y dificultades sexuales, 
            con respeto y profesionalismo.
          </p>
        </div>
        
        <div className="row g-4">
          {services.map((service, index) => (
            <div key={index} className="col-md-6 col-lg-3">
              <div className="card card-custom text-center">
                <div className="card-body">
                  <div className="card-icon mx-auto">
                    <i className={service.icon}></i>
                  </div>
                  <h5 className="card-title">{service.title}</h5>
                  <p className="card-text">{service.description}</p>
                  <a 
                    href="https://wa.me/5215512999642" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn btn-outline-primary btn-sm"
                  >
                    Agendar
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Specialties;