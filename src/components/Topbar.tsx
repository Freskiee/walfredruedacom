import React from 'react';

interface TopbarProps {
  isHidden: boolean;
}

const Topbar: React.FC<TopbarProps> = ({ isHidden }) => {
  return (
    <div className={`topbar ${isHidden ? 'hidden' : ''}`}>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6">
            <div className="d-flex align-items-center gap-3">
              <a href="tel:+525512999642" className="d-flex align-items-center">
                <i className="bi bi-telephone me-2"></i>
                +52 55 1299 9642
              </a>
              <a href="mailto:contacto@drwalfredrueda.com" className="d-none d-md-flex align-items-center">
                <i className="bi bi-envelope me-2"></i>
                contacto@drwalfredrueda.com
              </a>
            </div>
          </div>
          <div className="col-md-6 text-end">
            <div className="social-links">
              <a href="#" aria-label="Instagram">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" aria-label="Facebook">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" aria-label="Twitter">
                <i className="bi bi-twitter-x"></i>
              </a>
              <a href="#" aria-label="YouTube">
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Topbar;