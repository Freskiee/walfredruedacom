import React from 'react';

const InfoStrip: React.FC = () => {
  const infoItems = [
    {
      icon: 'bi-laptop',
      title: 'Tipo de consulta',
      description: 'En línea y presencial'
    },
    {
      icon: 'bi-credit-card',
      title: 'Formas de pago',
      description: 'Efectivo, tarjeta visa, transferencia, PayPal'
    },
    {
      icon: 'bi-clock',
      title: 'Horarios',
      description: 'Lunes a Jueves de 16:00 a 20:00 h\nSábados de 9:00 a 13:00 h\nDomingo de 9:00 a 12:00 h'
    },
    {
      icon: 'bi-shield-check',
      title: 'Cédulas',
      description: 'Cédula profesional: 3238649\nCédula Especialidad: 5052179'
    }
  ];

  return (
    <section id="info-strip" className="info-strip">
      <div className="container">
        <div className="row g-4">
          {infoItems.map((item, index) => (
            <div key={index} className="col-md-6 col-lg-3">
              <div className="info-pill">
                <i className={`${item.icon} fs-2 mb-3 d-block`}></i>
                <h5>{item.title}</h5>
                <p style={{ whiteSpace: 'pre-line' }}>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InfoStrip;