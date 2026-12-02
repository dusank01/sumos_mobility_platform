import type { ReactNode } from 'react';
import type { Direction, Institution, Service } from '../data/types';
import { Button } from './Button';
import { LinkButton } from './LinkButton';
import { Img, icons } from './icons';

const copy = {
  outgoing: {
    kicker: 'Outgoing · services of your home institution',
    kickerMobile: 'Outgoing · from your home institution',
    title: (i: Institution) => (i.isPartner ? `Leaving ${i.name}` : 'Leaving your home institution'),
    noticeTitle: 'Contact your mobility office',
    noticeText: 'Your home institution is not a SuMoS partner, so its services are not linked here.',
    change: 'Change home institution',
  },
  incoming: {
    kicker: 'Incoming · services of your destination',
    kickerMobile: 'Incoming · at your destination',
    title: (i: Institution) => (i.isPartner ? `Arriving at ${i.name}` : 'Arriving at your destination'),
    noticeTitle: 'Contact incoming institution mobility office',
    noticeText: 'Your destination is not a SuMoS partner, so its services are not linked here.',
    change: 'Change destination',
  },
};

function ServiceRow({ service, tone, institution }: { service: Service; tone: Direction; institution: Institution }) {
  const available = service.url !== null;
  const prefix = tone === 'outgoing' ? 'out' : 'inc';
  return (
    <li className={`service-row${available ? '' : ' service-row--unavailable'}`}>
      <span className={`service-row__tile service-row__tile--${tone}`} aria-hidden="true">
        <img
          className="service-row__icon only-desktop"
          src={`/assets/services/${prefix}-${service.kind}.svg`}
          width={22}
          height={22}
          alt=""
        />
        <img
          className="service-row__icon only-mobile"
          src={`/assets/services/flaticon-${service.kind}.svg`}
          width={28}
          height={28}
          alt=""
        />
      </span>
      <span className="service-row__text">
        <span className="service-row__title">{service.title}</span>
        <span className="service-row__desc">{service.description}</span>
      </span>
      {available ? (
        <LinkButton
          href={service.url!}
          tone={tone}
          label={`Open ${service.title} at ${institution.name} (opens in a new tab)`}
        />
      ) : (
        <span className="service-row__status">
          <span className="only-desktop">Not available yet</span>
          <span className="only-mobile">Not available</span>
        </span>
      )}
    </li>
  );
}

interface PanelProps {
  tone: Direction;
  institution: Institution;
  services: Service[];
  onChangeInstitution: () => void;
}

export function ServicePanel({ tone, institution, services, onChangeInstitution }: PanelProps) {
  const c = copy[tone];
  const headingId = `panel-${tone}-title`;
  const logo = institution.panelLogo ?? institution.logo;

  let body: ReactNode;
  if (!institution.isPartner) {
    body = (
      <div className="panel__note">
        <div className="notice" role="note">
          <span className="notice__icon" aria-hidden="true">
            <Img icon={icons.noticeAlert} />
          </span>
          <div className="notice__text">
            <p className="notice__title">{c.noticeTitle}</p>
            <p className="notice__body">{c.noticeText}</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" leadingIcon={icons.edit} onClick={onChangeInstitution}>
          {c.change}
        </Button>
      </div>
    );
  } else if (services.length === 0) {
    body = (
      <p className="panel__none">
        {institution.name} has not added links for this combination yet.
      </p>
    );
  } else {
    body = (
      <ul className="panel__list">
        {services.map((s) => (
          <ServiceRow key={s.kind} service={s} tone={tone} institution={institution} />
        ))}
      </ul>
    );
  }

  return (
    <section className={`panel panel--${tone}`} aria-labelledby={headingId}>
      <header className="panel__header">
        <span className={`panel__tile panel__tile--${tone}`} aria-hidden="true">
          <Img className="only-desktop" icon={tone === 'outgoing' ? icons.panelOut : icons.panelInc} />
          <Img className="only-mobile" icon={tone === 'outgoing' ? icons.panelOutMobile : icons.panelIncMobile} />
        </span>
        <span className="panel__heading">
          <span className="panel__kicker">
            <span className="only-desktop">{c.kicker}</span>
            <span className="only-mobile">{c.kickerMobile}</span>
          </span>
          <h2 id={headingId} className="panel__title">
            {c.title(institution)}
          </h2>
        </span>
        <span className="panel__logo only-desktop" aria-hidden="true">
          {logo ? <img src={logo} alt="" /> : <Img icon={icons.globePanel} />}
        </span>
      </header>
      {body}
    </section>
  );
}
