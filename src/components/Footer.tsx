import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center">
            <h5>WALFRED RUEDA — Psiquiatría y Salud Sexual</h5>
            <p className="mb-3">&copy; {currentYear} Todos los derechos reservados.</p>
            <div className="mb-3">
              <p className="mb-1"><strong>Cédula profesional:</strong> 3238649</p>
              <p className="mb-1"><strong>Cédula Especialidad:</strong> 5052179</p>
            </div>
            <div className="mb-3">
              <p className="mb-1">
                <i className="bi bi-telephone me-2"></i>
                <a href="tel:+525512999642">+52 55 1299 9642</a>
              </p>
              <p className="mb-0">
                <i className="bi bi-envelope me-2"></i>
                <a href="mailto:contacto@drwalfredrueda.com">contacto@drwalfredrueda.com</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;