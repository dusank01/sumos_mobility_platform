import { useState, type FormEvent } from 'react';
import type { InstitutionId } from '../data/types';
import { Button } from './Button';
import { InstitutionSelect } from './InstitutionSelect';
import { icons } from './icons';

interface Props {
  initialHome?: InstitutionId | null;
  initialDestination?: InstitutionId | null;
  submitLabel: string;
  onSubmit: (home: InstitutionId, destination: InstitutionId) => void;
  /** "row" = two selects side by side (desktop home); "stack" = overlay / mobile */
  layout?: 'row' | 'stack';
  className?: string;
  autoFocus?: boolean;
}

export function InstitutionForm({
  initialHome = null,
  initialDestination = null,
  submitLabel,
  onSubmit,
  layout = 'row',
  className,
  autoFocus,
}: Props) {
  const [home, setHome] = useState<InstitutionId | null>(initialHome);
  const [destination, setDestination] = useState<InstitutionId | null>(initialDestination);

  // Same partner can't be both home and destination; "Other" may be both sides.
  const sameConflict = home !== null && home === destination && home !== 'other';
  const ready = home !== null && destination !== null && !sameConflict;

  function handleHome(id: InstitutionId) {
    setHome(id);
    if (id === destination && id !== 'other') setDestination(null);
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    if (ready) onSubmit(home, destination);
  }

  return (
    <form className={['inst-form', `inst-form--${layout}`, className].filter(Boolean).join(' ')} onSubmit={submit}>
      <div className="inst-form__fields">
        <InstitutionSelect kind="home" value={home} onChange={handleHome} autoFocus={autoFocus} />
        <InstitutionSelect
          kind="destination"
          value={destination}
          onChange={setDestination}
          disabledIds={home && home !== 'other' ? [home] : []}
        />
      </div>
      <Button
        type="submit"
        variant="primary"
        block
        className="btn--strong"
        trailingIcon={icons.arrowWhite}
        disabled={!ready}
      >
        {submitLabel}
      </Button>
    </form>
  );
}
