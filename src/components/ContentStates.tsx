import { Button, ButtonLink } from './Button';
import { Img, icons } from './icons';

/** Same row count as the real panel it stands in for (outgoing 4, incoming 5), so nothing jumps. */
function SkeletonPanel({ rows }: { rows: number }) {
  return (
    <div className="skeleton-panel" aria-hidden="true">
      <div className="skeleton-panel__header">
        <span className="sk sk--tile" />
        <span className="skeleton-panel__bars">
          <span className="sk" style={{ width: 160, height: 10 }} />
          <span className="sk" style={{ width: 220, height: 18 }} />
        </span>
      </div>
      {Array.from({ length: rows }, (_, i) => (
        <div className="skeleton-panel__row" key={i}>
          <span className="sk sk--row-tile" />
          <span className="skeleton-panel__bars">
            <span className="sk" style={{ width: 180, height: 14 }} />
            <span className="sk" style={{ width: 240, height: 10 }} />
          </span>
          <span className="sk sk--action" />
        </div>
      ))}
    </div>
  );
}

export function LoadingPanels() {
  return (
    <div className="panels" role="status" aria-live="polite">
      <span className="visually-hidden">Loading services…</span>
      <SkeletonPanel rows={4} />
      <SkeletonPanel rows={5} />
    </div>
  );
}

interface EmptyProps {
  homeName: string;
  destinationName: string;
  homeOfficeUrl?: string;
  onChange: () => void;
}

export function EmptyState({ homeName, destinationName, homeOfficeUrl, onChange }: EmptyProps) {
  return (
    <div className="state-box" role="status">
      <span className="state-box__icon" aria-hidden="true">
        <Img icon={icons.emptySearch} />
      </span>
      <h2 className="state-box__title">No services for this combination yet</h2>
      <p className="state-box__text">
        Partners have not added links for {homeName} to {destinationName}. Contact your home mobility office or choose
        other institutions.
      </p>
      <div className="state-box__actions">
        <Button variant="ghost" size="sm" leadingIcon={icons.edit} onClick={onChange}>
          Change institutions
        </Button>
        {homeOfficeUrl && (
          <ButtonLink variant="ghost" size="sm" trailingIcon={icons.ext} href={homeOfficeUrl} external>
            Contact home office
          </ButtonLink>
        )}
      </div>
    </div>
  );
}

export function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="state-box" role="alert">
      <span className="state-box__icon" aria-hidden="true">
        <Img icon={icons.errorAlert} />
      </span>
      <h2 className="state-box__title">We couldn’t load the services</h2>
      <p className="state-box__text">
        Something went wrong while loading links for this combination. Try again in a moment.
      </p>
      <div className="state-box__actions">
        <Button variant="ghost" size="sm" leadingIcon={icons.retry} onClick={onRetry}>
          Try again
        </Button>
      </div>
    </div>
  );
}
