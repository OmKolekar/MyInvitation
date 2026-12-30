import type { ReactNode } from 'react';

interface GoldFiligreeFrameProps {
  children: ReactNode;
  highlighted?: boolean;
  className?: string;
}

export function GoldFiligreeFrame({
  children,
  highlighted = false,
  className = ''
}: GoldFiligreeFrameProps) {
  const classes = [
    'filigree-card',
    highlighted ? 'event-card-main' : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  return <article className={classes}>{children}</article>;
}
