export default function Presentacion() {
  return (
    <div className="hero-section reveal">
      <div className="hero-card">
        <div className="hero-content">
          <span className="hero-badge">Disponible para proyectos</span>
          <h1 className="hero-title">Soy Andres La Torre</h1>
          <p className="hero-subtitle">
            Desarrollador de software Junior apasionado por la tecnología
            y el desarrollo de aplicaciones empresariales. Actualmente estudio en la
            <strong> Universidad Nacional de Ingeniería (UNI)</strong> en Perú.
          </p>
          <p className="hero-description">
            Mi enfoque principal está en el ecosistema .NET, donde he desarrollado habilidades sólidas
            en C#, ASP.NET Core, ASP.NET MVC, Entity Framework y SQL Server.
          </p>
          <div className="hero-tech-stack">
            <span className="tech-badge">C#</span>
            <span className="tech-badge">.NET</span>
            <span className="tech-badge">ASP.NET Core</span>
            <span className="tech-badge">SQL Server</span>
            <span className="tech-badge">Entity Framework</span>
          </div>
        </div>
        <div className="hero-image-wrapper">
          <img className="hero-image" src="/images/foto.png" alt="Foto de Andrés La Torre" />
          <div className="hero-image-glow"></div>
        </div>
      </div>
    </div>
  );
}
