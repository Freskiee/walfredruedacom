import React from 'react';

const About: React.FC = () => {
  return (
    <section id="sobre" className="section bg-muted">
      <div className="container">
        <div className="row">
          <div className="col-lg-8">
            <h2 className="section-title text-start">Sobre el Doctor</h2>
            
            <div className="mb-5">
              <p className="fs-5 mb-4">
                Médico Cirujano por la UNAM, con especialidad en Psiquiatría por la UNAM y el Instituto Nacional de Psiquiatría Ramón de la Fuente Muñiz (INPRFM).
                Maestría en Ciencias Médicas y Alta Especialidad en TOC y Neurofisiología Cognitiva en Psiquiatría (UNAM–INPRFM).
                Formación en Estadística por CIMAT y Terapia Cognitivo-Conductual para Trastornos de la Alimentación (Centro de Psicoterapia Cognitivo Conductual).
                Doctor en Sexualidad Humana (AMSSAC) y Universidad Nexum de México.
                Actualmente cursa la Maestría en Terapia Sexual con enfoque clínico e interdisciplinario.
              </p>
            </div>

            <h3 className="h4 mb-4">Estudios</h3>
            <p className="mb-4">
              Médico Cirujano por la Universidad Nacional Autónoma de México (UNAM), con especialidad en Psiquiatría por la UNAM y el Instituto Nacional de Psiquiatría Ramón de la Fuente Muñiz.
              Cuenta con una Maestría en Ciencias Médicas por la misma institución, así como una Alta Especialidad en Trastorno Obsesivo-Compulsivo y Neurofisiología Cognitiva en Psiquiatría (UNAM-INPRFM).
              Posee formación en Estadística por el Centro de Investigación en Matemáticas (CIMAT) y estudios en Terapia Cognitivo-Conductual para Trastornos de la Alimentación por el Centro de Psicoterapia Cognitivo Conductual.
              Es Doctor en Sexualidad Humana por la Asociación Mexicana para la Salud Sexual A.C. (AMSSAC) y la Universidad Nexum de México. Actualmente cursa la Maestría en Terapia Sexual, con enfoque clínico e interdisciplinario.
            </p>
          </div>
          
          <div className="col-lg-4">
            <div className="d-flex flex-column align-items-center">
              <div className="mb-4 text-center">
                <img src="https://via.placeholder.com/120x60?text=UNAM" alt="UNAM" className="img-fluid mb-3 opacity-50" style={{filter: 'grayscale(100%)'}} />
                <img src="https://via.placeholder.com/120x60?text=INPRFM" alt="INPRFM" className="img-fluid mb-3 opacity-50" style={{filter: 'grayscale(100%)'}} />
                <img src="https://via.placeholder.com/120x60?text=AMSSAC" alt="AMSSAC" className="img-fluid opacity-50" style={{filter: 'grayscale(100%)'}} />
              </div>
              
              <div className="text-center">
                <div className="bg-white p-4 rounded-4 shadow-sm">
                  <h5 className="text-brand mb-3">Cédulas Profesionales</h5>
                  <p className="mb-1"><strong>Cédula profesional:</strong> 3238649</p>
                  <p className="mb-0"><strong>Cédula Especialidad:</strong> 5052179</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;