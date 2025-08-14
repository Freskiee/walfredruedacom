import React from 'react';

const ContactLocations: React.FC = () => {
  const locations = [
    {
      name: 'Briyam Medical Polanco',
      address: 'Av Presidente Masaryk 134-Int. 402. Polanco, Polanco V Secc, Miguel Hidalgo',
      mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.573!2d-99.1944!3d19.4326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1f92a9c8e5a47%3A0x9c8e5a479c8e5a47!2sAv.%20Presidente%20Masaryk%20134%2C%20Polanco%2C%20Polanco%20V%20Secc%2C%2011560%20Ciudad%20de%20M%C3%A9xico%2C%20CDMX!5e0!3m2!1ses!2smx!4v1635780000000!5m2!1ses!2smx'
    },
    {
      name: 'Briyam Medical Center Santa Fe',
      address: 'Vasco de Quiroga 3900-Torre B, Piso 5. Santa Fe, Contadero. Cuajimalpa de Morelos',
      mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.573!2d-99.2594!3d19.3656!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85ce0223c8a8a5a7%3A0x8a8a5a78a8a5a78a!2sVasco%20de%20Quiroga%203900%2C%20Santa%20Fe%2C%20Contadero%2C%20Cuajimalpa%20de%20Morelos%2C%2005109%20Ciudad%20de%20M%C3%A9xico%2C%20CDMX!5e0!3m2!1ses!2smx!4v1635780000000!5m2!1ses!2smx'
    }
  ];

  return (
    <section id="contacto" className="section">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title">Contacto y Ubicaciones</h2>
          <p className="section-subtitle">En línea y presencial</p>
          <p className="section-description">
            Para agendar tu consulta, utiliza nuestro asistente de chat o contáctanos directamente por WhatsApp.
          </p>
        </div>
        
        <div className="row g-4">
          {locations.map((location, index) => (
            <div key={index} className="col-lg-6">
              <div className="card card-custom">
                <div className="card-body">
                  <h5 className="card-title text-brand">{location.name}</h5>
                  <p className="card-text">
                    <i className="bi bi-geo-alt me-2"></i>
                    {location.address}
                  </p>
                  <div className="map-container">
                    <iframe
                      src={location.mapUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={`Mapa de ${location.name}`}
                    ></iframe>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="row mt-5">
          <div className="col-12 text-center">
            <div className="card card-custom">
              <div className="card-body">
                <h5 className="card-title">¿Listo para agendar?</h5>
                <p className="card-text mb-4">
                  Utiliza nuestro asistente de chat para una experiencia personalizada o contáctanos directamente.
                </p>
                <a 
                  href="https://wa.me/5215512999642" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-primary me-3"
                >
                  <i className="bi bi-whatsapp me-2"></i>
                  WhatsApp Directo
                </a>
                <button 
                  className="btn btn-outline-primary"
                  onClick={() => {
                    const chatBtn = document.querySelector('.chat-toggle-btn') as HTMLButtonElement;
                    if (chatBtn) chatBtn.click();
                  }}
                >
                  <i className="bi bi-chat-dots me-2"></i>
                  Usar Asistente
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactLocations;