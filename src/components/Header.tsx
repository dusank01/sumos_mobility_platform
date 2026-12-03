import { Link } from 'react-router-dom';
import './header.css';

export function Header() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="site-header__inner container">
        {/* SuMoS logo → full reload of the portal home; product name → portal home (client-side) */}
        <a className="site-header__logo-link" href="/">
          <img
            className="site-header__logo"
            src="/assets/logos/sumos-logo.png"
            width={150}
            height={64}
            alt="SuMoS Student Mobility Portal: home"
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
