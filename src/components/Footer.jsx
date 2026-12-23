import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ASSETS, CONTACT } from '../data/siteData';
import { SocialLinks } from './SocialIcons';

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleServices = (e) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <Link to="/" className="footer-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <img src={ASSETS.logo} alt="Sivon Technologies" />
          </Link>

          <div className="footer-links">
            <a href="#services" onClick={handleServices}>
              Services
            </a>
            <Link to="/founder">About Founder</Link>
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
          </div>

          <SocialLinks />
        </div>

        <div className="footer-bottom">
          <span>© 2026 Sivon Technologies</span>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </div>
      </div>
    </footer>
  );
}
