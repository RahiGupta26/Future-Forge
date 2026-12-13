import { Link } from 'react-router-dom';
import { ZapIcon } from './NeoIcons';
import '../../styles/Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <Link to="/" className="footer-logo" style={{ textDecoration: 'none' }}>
            <span className="footer-logo-icon">
              <ZapIcon size={18} />
            </span>
            <span className="footer-logo-text">Future Forge</span>
          </Link>
          <p className="footer-description">
            An interactive career simulator that helps you explore, plan, and forge your ideal tech career path.
          </p>
          <div className="footer-status-box">
            <span className="neo-pulse-square" />
            <span>6 TRACKS · LIVE SIMULATOR</span>
          </div>
        </div>

        <div className="footer-column">
          <h4 className="footer-column-title">Explore</h4>
          <div className="footer-links">
            <Link to="/careers" className="footer-link bs-arrow-slide">
              <span>Career Paths</span>
              <span className="bs-arrow-slide-target">↗</span>
            </Link>
            <Link to="/" className="footer-link bs-arrow-slide">
              <span>Why Future Forge</span>
              <span className="bs-arrow-slide-target">↗</span>
            </Link>
            <Link to="/mentor" className="footer-link bs-arrow-slide">
              <span>AI Mentor</span>
              <span className="bs-arrow-slide-target">↗</span>
            </Link>
            <Link to="/resume" className="footer-link bs-arrow-slide">
              <span>Resume Analyzer</span>
              <span className="bs-arrow-slide-target">↗</span>
            </Link>
          </div>
        </div>

        <div className="footer-column">
          <h4 className="footer-column-title">Top Roles</h4>
          <div className="footer-links">
            <Link to="/careers/software-engineer" className="footer-link bs-arrow-slide">
              <span>Software Engineer</span>
              <span className="bs-arrow-slide-target">↗</span>
            </Link>
            <Link to="/careers/data-scientist" className="footer-link bs-arrow-slide">
              <span>Data Scientist</span>
              <span className="bs-arrow-slide-target">↗</span>
            </Link>
            <Link to="/careers/cloud-architect" className="footer-link bs-arrow-slide">
              <span>Cloud Architect</span>
              <span className="bs-arrow-slide-target">↗</span>
            </Link>
            <Link to="/careers/cybersecurity-analyst" className="footer-link bs-arrow-slide">
              <span>Cybersecurity</span>
              <span className="bs-arrow-slide-target">↗</span>
            </Link>
          </div>
        </div>

        <div className="footer-column">
          <h4 className="footer-column-title">Account</h4>
          <div className="footer-links">
            <Link to="/login" className="footer-link bs-arrow-slide">
              <span>Sign In</span>
              <span className="bs-arrow-slide-target">↗</span>
            </Link>
            <Link to="/signup" className="footer-link bs-arrow-slide">
              <span>Sign Up</span>
              <span className="bs-arrow-slide-target">↗</span>
            </Link>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="footer-link bs-arrow-slide">
              <span>GitHub Project</span>
              <span className="bs-arrow-slide-target">↗</span>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copyright">
          &copy; {new Date().getFullYear()} Future Forge. Built for academic excellence and career discovery.
        </p>
        <span className="footer-copyright">CAREER SIMULATOR</span>
      </div>
    </footer>
  );
}

export default Footer;
