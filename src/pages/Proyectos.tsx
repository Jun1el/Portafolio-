import SEO from '../components/SEO';
import ProyectoCard from '../components/ProyectoCard';
import { obtenerProyectos } from '../data/projects';

export default function Proyectos() {
  const proyectos = obtenerProyectos();

  return (
    <>
      <SEO
        title="Proyectos"
        description="Proyectos desarrollados por Andres La Torre usando .NET, ASP.NET Core, Entity Framework y más."
      />

      <section className="proyectos-section">
        <div className="container">
          <div className="proyectos-header">
            <h1 className="proyectos-header__title">Mis Proyectos</h1>
            <p className="proyectos-header__subtitle">Una selección de proyectos en los que he trabajado, desde scripts personalizados hasta aplicaciones completas.</p>
            <div className="proyectos-header__divider"></div>
          </div>

          {proyectos.length > 0 && (
            <div className="proyectos-grid">
              {proyectos.map((proyecto) => (
                <ProyectoCard key={proyecto.Titulo} proyecto={proyecto} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
