import type { Direction } from '../data/types';
import { Img, icons } from './icons';
import './link-button.css';

interface Props {
  href: string;
  tone: Direction;
  /** Full accessible name, e.g. "Open Frequently asked questions at FOV Kranj (opens in a new tab)" */
  label: string;
}

/** Icon-only external link for a service row (Figma "Link button"). */
export function LinkButton({ href, tone, label }: Props) {
  return (
    <a
      className={`link-btn link-btn--${tone}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
    >
      <Img className="link-btn__icon link-btn__icon--default" icon={tone === 'outgoing' ? icons.linkOut : icons.linkInc} />
      <Img className="link-btn__icon link-btn__icon--hover" icon={icons.linkHover} />
    </a>
  );
}
