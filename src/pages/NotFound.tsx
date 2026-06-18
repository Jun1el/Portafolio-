import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function NotFound() {
  return (
    <>
      <SEO
        title="Error"
        description="Ocurrió un error al procesar tu solicitud."
      />

      <section className="error-section">
        <div className="error-card">
          <div className="error-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
              <path d="M12 8v4M12 16h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <h1 className="error-title">Ocurrió un error</h1>
          <p className="error-text">Algo salió mal al procesar tu solicitud. Por favor, intenta nuevamente.</p>
          <Link to="/" className="btn-premium">Volver al inicio</Link>
        </div>
      </section>
    </>
  );
}
