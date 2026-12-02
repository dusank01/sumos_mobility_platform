import { Link } from 'react-router-dom';
import { links } from '../config';
import './header.css';

export function Header() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="site-header__inner container">
        {/* Link map: SuMoS logo → project site; product name → portal home */}
        <a className="site-header__logo-link" href={links.aboutProject} target="_blank" rel="noopener noreferrer">
          <img
            className="site-header__logo"
            src="/assets/logos/sumos-logo.png"
            width={150}
            height={64}
            alt="SuMoS project website (opens in a new tab)"
          />
        </a>
        <span className="site-header__divider" aria-hidden="true" />
        <Link to="/" className="site-header__title">
          Student Mobility Portal
        </Link>
      </div>
    </header>
  );
}
