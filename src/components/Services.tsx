import React from 'react';

const Services: React.FC = () => {
  const services = [
    {
      icon: 'bi-brain',
      title: 'Depresión',
      description: 'Tratamiento especializado para episodios depresivos mayores y trastornos del estado de ánimo.',
    },
    {
      icon: 'bi-heart-pulse',
      title: 'Ansiedad',
      description: 'Manejo integral de trastornos de ansiedad generalizada, pánico y fobias específicas.',
    },
    {
      icon: 'bi-person-hearts',
      title: 'Disfunción eréctil',
      description: 'Abordaje multidisciplinario de la disfunción sexual masculina con enfoque médico y psicológico.',
    },
    {
      icon: 'bi-people',
      title: 'Terapia de pareja',
      description: 'Orientación especializada para mejorar la comunicación y fortalecer vínculos afectivos.',
    }
  ];

  return (
    <section id="servicios" className="section">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title">Servicios Especializados</h2>
          <p className="section-subtitle">Atención integral en salud mental y sexual</p>
        </div>
        
        <div className="row g-4">
          {services.map((service, index) => (
            <div key={index} className="col-md-6 col-lg-3">
              <div className="card card-custom text-center h-100">
                <div className="card-body d-flex flex-column">
                  <div className="card-icon mx-auto">
                    <i className={service.icon}></i>
                  </div>
                  <h5 className="card-title">{service.title}</h5>
                  <p className="card-text flex-grow-1">{service.description}</p>
                  <a 
                    href="https://wa.me/5215512999642" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn btn-outline-primary btn-sm mt-auto"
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

export default Services;