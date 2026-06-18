import type { Proyecto } from '../types';
import ProyectoCard from './ProyectoCard';

interface SeccionProjectsProps {
  proyectos: Proyecto[];
}

export default function SeccionProjects({ proyectos }: SeccionProjectsProps) {
  if (!proyectos || proyectos.length === 0) return null;

  return (
    <section className="proyectos-section">
      <div className="container">
        <div className="proyectos-header">
          <h2 className="proyectos-header__title">Mis Proyectos Recientes</h2>
          <div className="proyectos-header__divider"></div>
        </div>
        <div className="proyectos-grid">
          {proyectos.map((proyecto) => (
            <ProyectoCard key={proyecto.Titulo} proyecto={proyecto} />
          ))}
        </div>
      </div>
    </section>
  );
}
