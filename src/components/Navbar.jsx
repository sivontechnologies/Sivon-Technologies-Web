import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { ASSETS } from '../data/siteData';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleAnchor = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link
          to="/"
          className="header-logo"
          onClick={(e) => {
            if (location.pathname === '/') {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
            setMenuOpen(false);
          }}
        >
          <img src={ASSETS.logo} alt="Sivon Technologies" />
        </Link>

        <nav className="nav-pill" aria-label="Main navigation">
          <a href="/#services" className="nav-link" onClick={(e) => handleAnchor(e, 'services')}>
            Services
          </a>
          <a href="/#products" className="nav-link" onClick={(e) => handleAnchor(e, 'products')}>
            Our Softwares
          </a>
          <a href="/#faqs" className="nav-link" onClick={(e) => handleAnchor(e, 'faqs')}>
            FAQs
          </a>
          <a href="/#contact" className="nav-link" onClick={(e) => handleAnchor(e, 'contact')}>
            Contact
          </a>
        </nav>

        <div className="nav-right">
          <a
            href="/#contact"
            className="nav-cta"
            onClick={(e) => handleAnchor(e, 'contact')}
          >
            <span>Get Started</span>
            <ArrowUpRight size={15} />
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer">
          <a href="/#services" onClick={(e) => handleAnchor(e, 'services')}>
            Services
          </a>
          <a href="/#products" onClick={(e) => handleAnchor(e, 'products')}>
            Our Softwares
          </a>
          <a href="/#faqs" onClick={(e) => handleAnchor(e, 'faqs')}>
            FAQs
          </a>
          <a href="/#contact" onClick={(e) => handleAnchor(e, 'contact')}>
            Contact
          </a>
        </div>
      )}
    </header>
  );
}
