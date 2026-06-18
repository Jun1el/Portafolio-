import type { Proyecto } from '../types';

interface ProyectoCardProps {
  proyecto: Proyecto;
}

export default function ProyectoCard({ proyecto }: ProyectoCardProps) {
  return (
    <div className="proyecto-card">
      <div className="proyecto-card__image-wrapper">
        <img src={proyecto.ImgURL} className="proyecto-card__image" alt={proyecto.Titulo} loading="lazy" />
        <div className="proyecto-card__image-overlay"></div>
      </div>
      <div className="proyecto-card__body">
        <h3 className="proyecto-card__title">{proyecto.Titulo}</h3>
        <p className="proyecto-card__description">{proyecto.Descripcion}</p>
        {proyecto.Tecnologias && proyecto.Tecnologias.length > 0 && (
          <div className="proyecto-card__techs">
            {proyecto.Tecnologias.map((tech) => (
              <span key={tech} className="proyecto-card__tech">{tech}</span>
            ))}
          </div>
        )}
        <a href={proyecto.Link} className="proyecto-card__link" target="_blank" rel="noreferrer noopener">
          Ver Proyecto
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 17L17 7M17 7H7M17 7v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      </div>
    </div>
  );
}
