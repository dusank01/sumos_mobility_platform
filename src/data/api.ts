import catalogJson from './catalog.json';
import type { Catalog, Institution, InstitutionId, Service, ServicesResult } from './types';

const catalog = catalogJson as unknown as Catalog;

export const institutions: Institution[] = catalog.institutions;

const byId = new Map(institutions.map((i) => [i.id, i]));

export function getInstitution(id: string | null | undefined): Institution | undefined {
  return id ? byId.get(id as InstitutionId) : undefined;
}

function appliesTo(service: Service, counterpart: InstitutionId) {
  return !service.partners || service.partners.includes(counterpart);
}

/**
 * Services for a (home, destination) pair:
 *   outgoing = home institution, direction "outgoing"
 *   incoming = destination institution, direction "incoming"
 *
 * The catalogue is bundled JSON today; this async boundary is where a real
 * API/CMS call goes later. `options.fail` simulates a network error.
 */
export async function loadServices(
  home: InstitutionId,
  destination: InstitutionId,
  options: { fail?: boolean; signal?: AbortSignal } = {},
): Promise<ServicesResult> {
  await delay(450, options.signal);
  if (options.fail) throw new Error('Simulated network error');

  return {
    outgoing: catalog.services.filter(
      (s) => s.institution === home && s.direction === 'outgoing' && appliesTo(s, destination),
    ),
    incoming: catalog.services.filter(
      (s) => s.institution === destination && s.direction === 'incoming' && appliesTo(s, home),
    ),
  };
}

function delay(ms: number, signal?: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const t = setTimeout(resolve, ms);
    signal?.addEventListener('abort', () => {
      clearTimeout(t);
      reject(new DOMException('Aborted', 'AbortError'));
    });
  });
}
