export type InstitutionId = 'foi' | 'fov' | 'fon' | 'esiea' | 'uniza' | 'other';

export interface Institution {
  id: InstitutionId;
  /** Display name, e.g. "FON Belgrade" */
  name: string;
  /** Second line in the dropdown, e.g. "University of Belgrade" */
  university: string;
  /** Logo (PNG/SVG) under /public. Absent for "other" (globe mark is used). */
  logo?: string;
  /** Optional larger logo for the panel header (falls back to `logo`). */
  panelLogo?: string;
  /** Desktop title-band background (Figma render: photo + gradient, 740px wide, anchored right). */
  heroImage?: string;
  /** Raw building photo, used for the mobile title band. */
  heroPhoto?: string;
  /** CSS object-position for heroImage. */
  heroPosition?: string;
  isPartner: boolean;
  mobilityOfficeUrl?: string;
}

export type ServiceKind = 'ai-assistant' | 'faq' | 'documents' | 'course-information' | 'contact';
export type Direction = 'outgoing' | 'incoming';

export interface Service {
  institution: InstitutionId;
  direction: Direction;
  kind: ServiceKind;
  title: string;
  description: string;
  /** null => "Not available yet" */
  url: string | null;
  /**
   * Optional: the service is only offered for these partner institutions
   * (the other side of the exchange). Omit when it applies to every partner.
   */
  partners?: InstitutionId[];
}

export interface Catalog {
  institutions: Institution[];
  services: Service[];
}

export interface ServicesResult {
  outgoing: Service[];
  incoming: Service[];
}
