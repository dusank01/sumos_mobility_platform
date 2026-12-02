import type { CSSProperties } from 'react';
import type { Institution } from '../data/types';
import { Img, icons } from './icons';

function RoutePill({ institution, role }: { institution: Institution; role: 'home' | 'destination' }) {
  return (
    <div className={`route-pill route-pill--${role}`}>
      <span className="route-pill__logo" aria-hidden="true">
        {institution.logo ? <img src={institution.logo} alt="" /> : <Img icon={icons.globePanel} />}
      </span>
      <span className="route-pill__text">
        <span className="route-pill__kicker">{role === 'home' ? 'Home · outgoing' : 'Destination · incoming'}</span>
        <span className="route-pill__name">{institution.name}</span>
      </span>
    </div>
  );
}

export function TitleBand({ home, destination }: { home: Institution; destination: Institution }) {
  // Desktop: Figma render of the destination photo + gradient, anchored right.
  const style = destination.heroImage
    ? ({ '--band-image': `url("${destination.heroImage}")` } as CSSProperties)
    : undefined;

  return (
    <section
      className={`title-band${destination.heroImage ? ' title-band--photo' : ''}`}
      style={style}
      aria-labelledby="services-title"
    >
      {destination.heroPhoto && (
        <img
          className="title-band__photo only-mobile"
          src={destination.heroPhoto}
          alt=""
          aria-hidden="true"
          style={{ objectPosition: destination.heroPosition }}
        />
      )}
      <div className="title-band__inner container">
        <h1 id="services-title" className="title-band__title">
          How can we help you?
        </h1>
        <p className="title-band__lead">
          Links to the services of both institutions. Each link opens the
          <br className="only-desktop" /> partner’s own service in a new tab.
        </p>
        <div className="route" aria-label={`From ${home.name} to ${destination.name}`} role="group">
          <RoutePill institution={home} role="home" />
          <span className="route__arrow" aria-hidden="true">
            <Img icon={icons.routeArrow} />
          </span>
          <RoutePill institution={destination} role="destination" />
        </div>
      </div>
    </section>
  );
}
