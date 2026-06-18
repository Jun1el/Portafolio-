import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Presentacion from '../components/Presentacion';
import Habilidades from '../components/Habilidades';
import SeccionProjects from '../components/SeccionProjects';
import { obtenerProyectos } from '../data/projects';

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Andres La Torre",
  "jobTitle": "Desarrollador de Software Junior",
  "url": "https://andres-latorre.onrender.com",
  "sameAs": [
    "https://github.com/Jun1el",
    "https://www.linkedin.com/in/andres-la-torre-vasquez-848a43286/"
  ],
  "alumniOf": {
    "@type": "CollegeOrUniversity",
    "name": "Universidad Nacional de Ingeniería"
  },
  "knowsAbout": ["C#", "ASP.NET Core", "Entity Framework", "SQL Server", ".NET", "Docker"]
};

export default function Index() {
  const proyectos = obtenerProyectos().slice(0, 3);

  return (
    <>
      <SEO
        title="Andres La Torre - Desarrollador .NET Junior"
        description="Portafolio de Andres La Torre, desarrollador .NET Junior especializado en ASP.NET Core, C#, Entity Framework y SQL Server. Universidad Nacional de Ingeniería, Perú."
        jsonLd={jsonLd}
      />

      <Presentacion />

      <Habilidades />

      <SeccionProjects proyectos={proyectos} />

      <div className="home-cta reveal reveal-delay-2">
        <Link to="/proyectos" className="btn-premium">Ver todos los proyectos</Link>
      </div>
    </>
  );
}
