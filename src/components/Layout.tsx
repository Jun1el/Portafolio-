import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import FriendlySpirit from './FriendlySpirit';
import { useTheme } from '../hooks/useTheme';

export default function Layout() {
  const { toggleTheme } = useTheme();
  const location = useLocation();
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');
    if (reveals.length > 0 && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('revealed');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.1,
          rootMargin: '0px 0px -40px 0px',
        }
      );

      reveals.forEach((el) => {
        observer.observe(el);
      });

      return () => {
        reveals.forEach((el) => {
          observer.unobserve(el);
        });
      };
    } else {
      reveals.forEach((el) => {
        el.classList.add('revealed');
      });
    }
  }, [location.pathname]);

  return (
    <>
      <div className="wave-container">
        <div className="wave"></div>
        <div className="wave"></div>
        <div className="wave"></div>
      </div>

      <Navbar onThemeToggle={toggleTheme} />

      <div className="container" ref={mainRef}>
        <main role="main" className="pb-3">
          <Outlet />
        </main>
      </div>

      <Footer />

      <FriendlySpirit />
    </>
  );
}
