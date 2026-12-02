/**
 * Icon assets exported from Figma. width/height are the SVG's own root size:
 * it is centred in the slot that holds it (18px for buttons, etc.), which
 * reproduces the insets used in the design.
 */
export interface IconAsset {
  src: string;
  width: number;
  height: number;
}

const i = (src: string, width: number, height: number): IconAsset => ({ src, width, height });
const base = '/assets/icons/';

export const icons = {
  // Buttons (18px slot)
  arrowWhite: i(`${base}btn-primary-arrow.svg`, 12.4, 10.9),
  arrowOnGreen: i(`${base}btn-ongreen-arrow.svg`, 12, 10.5),
  swap: i(`${base}btn-ghost-swap.svg`, 15.4, 13.9),
  edit: i(`${base}btn-ghost-edit.svg`, 16.924, 16.9071),
  retry: i(`${base}btn-ghost-retry.svg`, 15.4, 15.4),
  ext: i(`${base}btn-ghost-ext.svg`, 15.4, 15.4),

  // Select
  chevronDown: i(`${base}chevron-down.svg`, 11.9, 6.9),
  labelOut: i(`${base}label-out.svg`, 15.2505, 13.0036),
  labelInc: i(`${base}label-inc.svg`, 15.2334, 14.9),
  check: i(`${base}check.svg`, 13.9, 10.15),
  globeMenu: i(`${base}globe-menu.svg`, 17.0133, 17.0133),

  // Title band / panels
  routeArrow: i(`${base}route-arrow.svg`, 14.7333, 12.9),
  panelOut: i(`${base}panel-out.svg`, 23.5944, 19.9433),
  panelInc: i(`${base}panel-inc.svg`, 23.5667, 23.025),
  panelOutMobile: i(`${base}panel-out-mobile.svg`, 21.9256, 18.5554),
  panelIncMobile: i(`${base}panel-inc-mobile.svg`, 21.9, 21.4),
  globePanel: i(`${base}globe-panel.svg`, 28.3556, 28.3556),

  // Link button
  linkOut: i(`${base}link-out-default.svg`, 20, 20),
  linkInc: i(`${base}link-inc-default.svg`, 20, 20),
  linkHover: i(`${base}link-hover.svg`, 20, 20),

  // States / overlay
  close: i(`${base}close.svg`, 20, 20),
  emptySearch: i(`${base}empty-search.svg`, 39.2571, 39.2571),
  errorAlert: i(`${base}error-alert.svg`, 43.289, 39.2851),
  noticeAlert: i(`${base}notice-alert.svg`, 18.58, 16.9116),
};

export function Img({ icon, className }: { icon: IconAsset; className?: string }) {
  return <img className={className} src={icon.src} width={icon.width} height={icon.height} alt="" />;
}
