import { useRef, useState, type PointerEvent } from 'react';
import { Dialog, Heading, Modal, ModalOverlay } from 'react-aria-components';
import { MOBILE_QUERY } from '../config';
import type { InstitutionId } from '../data/types';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { InstitutionForm } from './InstitutionForm';
import { Img, icons } from './icons';
import './overlay.css';

interface Props {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  home: InstitutionId;
  destination: InstitutionId;
  onSubmit: (home: InstitutionId, destination: InstitutionId) => void;
}

/**
 * "Change institutions": centred modal on desktop, bottom sheet on mobile.
 * React Aria handles focus trap, Esc, outside click (scrim), scroll lock and
 * returning focus to the trigger.
 */
export function ChangeInstitutionsOverlay({ isOpen, onOpenChange, home, destination, onSubmit }: Props) {
  const isMobile = useMediaQuery(MOBILE_QUERY);
  const [dragY, setDragY] = useState(0);
  const drag = useRef<{ startY: number; id: number } | null>(null);

  function onGrabStart(e: PointerEvent<HTMLDivElement>) {
    drag.current = { startY: e.clientY, id: e.pointerId };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function onGrabMove(e: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return;
    setDragY(Math.max(0, e.clientY - drag.current.startY));
  }
  function onGrabEnd() {
    if (!drag.current) return;
    drag.current = null;
    if (dragY > 96) onOpenChange(false);
    setDragY(0);
  }

  const variant = isMobile ? 'sheet' : 'modal';

  return (
    <ModalOverlay
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      isDismissable
      className={`overlay overlay--${variant}`}
    >
      <Modal
        className={`overlay__panel overlay__panel--${variant}`}
        style={dragY ? { transform: `translateY(${dragY}px)`, transition: 'none' } : undefined}
      >
        <Dialog className="overlay__dialog" aria-describedby="overlay-desc">
          {({ close }) => (
            <>
              {isMobile && (
                <div
                  className="overlay__grabber-zone"
                  onPointerDown={onGrabStart}
                  onPointerMove={onGrabMove}
                  onPointerUp={onGrabEnd}
                  onPointerCancel={onGrabEnd}
                  aria-hidden="true"
                >
                  <span className="overlay__grabber" />
                </div>
              )}
              <div className="overlay__head">
                <div className="overlay__head-text">
                  <Heading slot="title" className="overlay__title">
                    Change institutions
                  </Heading>
                  <p id="overlay-desc" className="overlay__desc">
                    Choose a new home and destination institution.
                    <br className="only-desktop" /> The links will update for the new combination.
                  </p>
                </div>
                <button type="button" className="overlay__close" onClick={close} aria-label="Close">
                  <Img icon={icons.close} />
                </button>
              </div>
              <InstitutionForm
                layout="stack"
                initialHome={home}
                initialDestination={destination}
                submitLabel="Explore my mobility"
                onSubmit={(h, d) => {
                  onSubmit(h, d);
                  close();
                }}
              />
            </>
          )}
        </Dialog>
      </Modal>
    </ModalOverlay>
  );
}
