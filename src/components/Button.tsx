import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { Img, type IconAsset } from './icons';
import './button.css';

type Variant = 'primary' | 'ghost' | 'on-green';

interface CommonProps {
  variant?: Variant;
  size?: 'md' | 'sm';
  block?: boolean;
  leadingIcon?: IconAsset;
  trailingIcon?: IconAsset;
  /** Render only the icon; pass an aria-label. */
  iconOnly?: boolean;
  children?: ReactNode;
  className?: string;
}

function classes({ variant = 'primary', size = 'md', block, iconOnly, className }: CommonProps) {
  return [
    'btn',
    `btn--${variant}`,
    size === 'sm' && 'btn--sm',
    block && 'btn--block',
    iconOnly && 'btn--icon-only',
    className,
  ]
    .filter(Boolean)
    .join(' ');
}

function Content({ leadingIcon, trailingIcon, iconOnly, children }: CommonProps) {
  return (
    <>
      {leadingIcon && (
        <span className="btn__icon" aria-hidden="true">
          <Img icon={leadingIcon} />
        </span>
      )}
      {!iconOnly && <span className="btn__label">{children}</span>}
      {trailingIcon && (
        <span className="btn__icon" aria-hidden="true">
          <Img icon={trailingIcon} />
        </span>
      )}
    </>
  );
}

type ButtonProps = CommonProps & Omit<ComponentPropsWithoutRef<'button'>, 'children' | 'className'>;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant, size, block, leadingIcon, trailingIcon, iconOnly, children, className, type = 'button', ...rest },
  ref,
) {
  const common = { variant, size, block, leadingIcon, trailingIcon, iconOnly, children, className };
  return (
    <button ref={ref} type={type} className={classes(common)} {...rest}>
      <Content {...common} />
    </button>
  );
});

type LinkProps = CommonProps &
  Omit<ComponentPropsWithoutRef<'a'>, 'children' | 'className'> & {
    /** Opens in a new tab and announces it to screen readers. */
    external?: boolean;
  };

export function ButtonLink({
  variant,
  size,
  block,
  leadingIcon,
  trailingIcon,
  iconOnly,
  children,
  className,
  external,
  ...rest
}: LinkProps) {
  const common = { variant, size, block, leadingIcon, trailingIcon, iconOnly, children, className };
  return (
    <a
      className={classes(common)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      <Content {...common} />
      {external && <span className="visually-hidden"> (opens in a new tab)</span>}
    </a>
  );
}
