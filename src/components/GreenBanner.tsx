import { links } from '../config';
import { ButtonLink } from './Button';
import { icons } from './icons';
import './green-banner.css';

export function GreenBanner() {
  return (
    <section className="green-banner" aria-labelledby="green-title">
      <div className="green-banner__decor" aria-hidden="true">
        <img className="green-banner__circle-left" src="/assets/illustrations/green-decor-circle-left.svg" alt="" />
        <img className="green-banner__circle-right" src="/assets/illustrations/green-decor-circle-right.svg" alt="" />
        <img className="green-banner__ring" src="/assets/illustrations/green-decor-ring.png" width={330} height={330} alt="" />
      </div>
      <img
        className="green-banner__art"
        src="/assets/illustrations/green-tool.svg"
        width={300}
        height={278}
        alt=""
        aria-hidden="true"
      />
      <div className="green-banner__content">
        <span className="green-banner__chip">SUMOS GREEN BENCHMARKING</span>
        <h2 id="green-title" className="green-banner__title">
          How green is your exchange?
        </h2>
        <p className="green-banner__text">
          Compare your ecological footprint with other students and get tips for travelling, living and studying more
          sustainably during your mobility.
        </p>
        <ButtonLink
          variant="on-green"
          size="sm"
          trailingIcon={icons.arrowOnGreen}
          href={links.greenMobilityTool}
          external
          className="green-banner__cta"
        >
          Open Green Mobility Tool
        </ButtonLink>
      </div>
    </section>
  );
}
