import React from 'react';
import clsx from 'clsx';
import styles from './Card.module.css';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'elevated' | 'flat' | 'outline';
  interactive?: boolean;
}

export default function Card({
  className,
  variant = 'elevated',
  interactive = false,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={clsx(
        styles.card,
        styles[`variant-${variant}`],
        interactive && styles.interactive,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
