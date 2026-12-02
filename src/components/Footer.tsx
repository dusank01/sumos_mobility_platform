import { links } from '../config';
import './footer.css';

export function Footer() {
  const year = 2026;
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <div className="site-footer__inner container">
          <div className="site-footer__logos">
            <img className="site-footer__sumos" src="/assets/logos/sumos-logo.png" width={234} height={100} alt="SuMoS: Strengthening the ecosystem for sustainable student mobility" />
            <img className="site-footer__eu" src="/assets/images/eu-cofunded.png" width={270} height={59} alt="Co-funded by the Erasmus+ Programme of the European Union" />
          </div>
          <nav className="site-footer__links" aria-label="Footer">
            <a href={links.aboutProject} target="_blank" rel="noopener noreferrer">
              About SuMoS project<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            <a href={links.contact} target="_blank" rel="noopener noreferrer">
              Contact<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            <a href={links.termsAndPrivacy} target="_blank" rel="noopener noreferrer">
              Terms of service and privacy notice<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </nav>
          <p className="site-footer__legal only-mobile">
            The sole responsibility for the content of this website lies with the authors. It does not necessarily
            reflect the opinion of the European Union.
            <br />
            Copyright © {year} FOI Varaždin. All Rights Reserved.
          </p>
        </div>
      </div>
      <div className="site-footer__bottom only-desktop">
        <p>
          The sole responsibility for the content of this website lies with the authors. It does not necessarily reflect
          the opinion of the European Union.
          <br />
          Copyright © {year} FOI Varaždin. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
