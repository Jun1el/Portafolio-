export default function Habilidades() {
  return (
    <div className="skills-section reveal reveal-delay-1">
      <div className="skills-header">
        <h2 className="skills-title">Habilidades</h2>
        <p className="skills-subtitle">Tecnologías y herramientas con las que trabajo</p>
      </div>
      <div className="skills-grid">
        <div className="skill-card">
          <div className="skill-card__icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <h3 className="skill-card__title">Backend</h3>
          <div className="skill-card__badges">
            <span className="skill-badge">.NET MVC</span>
            <span className="skill-badge">ASP.NET Core</span>
            <span className="skill-badge">Entity Framework</span>
            <span className="skill-badge">SQL Server</span>
          </div>
        </div>
        <div className="skill-card">
          <div className="skill-card__icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h3 className="skill-card__title">Frontend</h3>
          <div className="skill-card__badges">
            <span className="skill-badge">HTML</span>
            <span className="skill-badge">CSS</span>
            <span className="skill-badge">JavaScript</span>
            <span className="skill-badge">Razor</span>
            <span className="skill-badge">Bootstrap</span>
          </div>
        </div>
        <div className="skill-card">
          <div className="skill-card__icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h3 className="skill-card__title">CI/CD</h3>
          <div className="skill-card__badges">
            <span className="skill-badge">GitHub</span>
            <span className="skill-badge">Docker</span>
            <span className="skill-badge">AWS</span>
            <span className="skill-badge">Azure</span>
          </div>
        </div>
      </div>
    </div>
  );
}
