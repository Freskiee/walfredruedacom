import React from 'react';

const Videos: React.FC = () => {
  const videos = [
    {
      title: 'Entrevista sobre Salud Mental',
      embedUrl: 'https://www.youtube.com/embed/6uX_fRprN_8',
      type: 'youtube'
    },
    {
      title: 'Participación en Panel de Expertos',
      embedUrl: 'https://www.youtube.com/embed/yCw2wcaS_9w',
      type: 'youtube'
    },
    {
      title: 'Conferencia sobre Sexualidad',
      embedUrl: 'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Fwatch%2F%3Fv%3D399258438928709&show_text=false&width=560',
      type: 'facebook'
    }
  ];

  return (
    <section id="entrevistas" className="section bg-muted">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title">Entrevistas y participaciones</h2>
          <p className="section-subtitle">Compartiendo conocimiento especializado</p>
        </div>
        
        <div className="row g-4">
          {videos.map((video, index) => (
            <div key={index} className="col-lg-4">
              <div className="video-card">
                <iframe
                  src={video.embedUrl}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{
                    border: 'none',
                    overflow: 'hidden',
                    width: '100%',
                    height: '100%'
                  }}
                ></iframe>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Videos;