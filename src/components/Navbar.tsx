import { useState } from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

interface NavbarProps {
  onThemeToggle: () => void;
}

export default function Navbar({ onThemeToggle }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen(prev => !prev);
  };

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <header>
      <nav className="navbar navbar-expand-sm navbar-toggleable-sm navbar-dark navbar-premium mb-3">
        <div className="container-fluid">
          <Link className="navbar-brand navbar-brand-premium" to="/" onClick={handleLinkClick}>
            <span className="brand-dot"></span>
            Andres <span className="brand-highlight">La Torre</span>
          </Link>
          <button
            className="navbar-toggler navbar-toggler-premium"
            type="button"
            onClick={handleToggle}
            aria-controls="navbarContent"
            aria-expanded={isOpen}
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className={`navbar-collapse ${isOpen ? 'show' : ''}`} id="navbarContent">
            <ul className="navbar-nav flex-grow-1">
              <li className="nav-item">
                <Link className="nav-link nav-link-premium" to="/proyectos" onClick={handleLinkClick}>Proyectos</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link nav-link-premium" to="/contacto" onClick={handleLinkClick}>Contacto</Link>
              </li>
            </ul>
            <ThemeToggle onToggle={onThemeToggle} />
          </div>
        </div>
      </nav>
    </header>
  );
}
