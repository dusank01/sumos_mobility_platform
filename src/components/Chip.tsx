import type { ReactNode } from 'react';
import './chip.css';

interface Props {
  tone?: 'neutral' | 'outgoing' | 'incoming';
  className?: string;
  children: ReactNode;
}

export function Chip({ tone = 'neutral', className, children }: Props) {
  return <span className={['chip', `chip--${tone}`, className].filter(Boolean).join(' ')}>{children}</span>;
}
