import { useEffect, useRef, useState } from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '../components/Button';
import { ChangeInstitutionsOverlay } from '../components/ChangeInstitutionsOverlay';
import { EmptyState, ErrorState, LoadingPanels } from '../components/ContentStates';
import { GreenBanner } from '../components/GreenBanner';
import { ServicePanel } from '../components/ServicePanel';
import { TitleBand } from '../components/TitleBand';
import { icons } from '../components/icons';
import { getInstitution, loadServices } from '../data/api';
import type { InstitutionId, ServicesResult } from '../data/types';
import './services.css';

type State =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; data: ServicesResult };

/** Skeleton only appears if loading takes longer than this (no flicker). */
const SKELETON_DELAY = 150;

export function ServicesPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const home = getInstitution(params.get('from'));
  const destination = getInstitution(params.get('to'));
  // ?simulate=error makes the first request fail, to demo the Error state.
  const simulateError = params.get('simulate') === 'error';

  const [state, setState] = useState<State>({ status: 'loading' });
  const [showSkeleton, setShowSkeleton] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [overlayOpen, setOverlayOpen] = useState(false);
  const changeBtn = useRef<HTMLButtonElement>(null);

  const homeId = home?.id;
  const destId = destination?.id;

  useEffect(() => {
    if (!homeId || !destId) return;
    const ctrl = new AbortController();
    setState({ status: 'loading' });
    setShowSkeleton(false);
    const t = setTimeout(() => setShowSkeleton(true), SKELETON_DELAY);

    loadServices(homeId, destId, { signal: ctrl.signal, fail: simulateError && attempt === 0 })
      .then((data) => setState({ status: 'ready', data }))
      .catch((err: unknown) => {
        if ((err as Error).name !== 'AbortError') setState({ status: 'error' });
      })
      .finally(() => clearTimeout(t));

    return () => {
      ctrl.abort();
      clearTimeout(t);
    };
  }, [homeId, destId, attempt, simulateError]);

  if (!home || !destination) return <Navigate to="/" replace />;

  const go = (from: InstitutionId, to: InstitutionId) => navigate(`/services?from=${from}&to=${to}`);
  const openChange = () => setOverlayOpen(true);

  let content;
  if (state.status === 'loading') {
    content = showSkeleton ? <LoadingPanels /> : <div className="panels panels--pending" aria-busy="true" />;
  } else if (state.status === 'error') {
    content = <ErrorState onRetry={() => setAttempt((a) => a + 1)} />;
  } else {
    const { outgoing, incoming } = state.data;
    const nothing =
      outgoing.length === 0 && incoming.length === 0 && home.isPartner && destination.isPartner;
    content = nothing ? (
      <EmptyState
        homeName={home.name}
        destinationName={destination.name}
        homeOfficeUrl={home.mobilityOfficeUrl}
        onChange={openChange}
      />
    ) : (
      <div className="panels">
        <ServicePanel tone="outgoing" institution={home} services={outgoing} onChangeInstitution={openChange} />
        <ServicePanel tone="incoming" institution={destination} services={incoming} onChangeInstitution={openChange} />
      </div>
    );
  }

  return (
    <>
      <TitleBand home={home} destination={destination} />
      <section className="services" aria-label="Services">
        <div className="services__inner container">
          <div className="services__actions">
            <Button
              variant="ghost"
              size="sm"
              leadingIcon={icons.swap}
              onClick={() => go(destination.id, home.id)}
              className="services__swap"
              aria-label="Swap direction"
            >
              <span className="only-desktop">Swap direction</span>
            </Button>
            <Button
              ref={changeBtn}
              variant="ghost"
              size="sm"
              leadingIcon={icons.edit}
              onClick={openChange}
            >
              Change institutions
            </Button>
          </div>
          <div aria-live="polite">{content}</div>
          <GreenBanner />
        </div>
      </section>
      <ChangeInstitutionsOverlay
        key={`${home.id}-${destination.id}-${overlayOpen}`}
        isOpen={overlayOpen}
        onOpenChange={setOverlayOpen}
        home={home.id}
        destination={destination.id}
        onSubmit={go}
      />
    </>
  );
}
