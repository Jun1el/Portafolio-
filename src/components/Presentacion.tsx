export default function Presentacion() {
  return (
    <div className="hero-section reveal">
      <div className="hero-card">
        <div className="hero-content">
          <span className="hero-badge">Disponible para proyectos</span>
          <h1 className="hero-title">ANDRES LA TORRE</h1>
          <p className="hero-subtitle">
            Desarrollador de software Junior enfocado en el desarrollo web e Inteligencia Artificial. Actualmente estoy en 9no ciclo en la
            <strong> Universidad Nacional de Ingeniería (UNI)</strong> en Lima-Perú.
          </p>
          <p className="hero-description">
            Mi enfoque principal está en el ecosistema .NET, donde he desarrollado proyectos utilizando tecnologías como C#, ASP.NET Core, ASP.NET MVC, Entity Framework y SQL Server. Además, tengo experiencia en el desarrollo de aplicaciones web modernas con Next.js y Supabase, así como en la implementación de soluciones de inteligencia artificial utilizando Python y herramientas como Google Colab y Hugging Face. Estoy comprometido con la mejora continua y la adopción de buenas prácticas de desarrollo para crear soluciones eficientes y escalables.
            
          </p>
          <div className="hero-tech-stack">
            <span className="tech-badge">C#</span>
            <span className="tech-badge">.NET</span>
            <span className="tech-badge">ASP.NET Core</span>
            <span className="tech-badge">SQL Server</span>
            <span className="tech-badge">Python</span>
            <span className="tech-badge">React</span>
            <span className="tech-badge">Next.js</span>
            <span className="tech-badge">Docker</span>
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
