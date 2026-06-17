import React from 'react';
import clsx from 'clsx';
import styles from './ProgressBar.module.css';

export interface ProgressBarProps {
  progress: number;
  max?: number;
  color?: 'green' | 'orange' | 'blue' | 'pink' | 'default';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  label?: string;
  className?: string;
}

export default function ProgressBar({
  progress,
  max = 100,
  color = 'green',
  size = 'md',
  showLabel = false,
  label,
  className
}: ProgressBarProps) {
  const percentage = Math.min(100, Math.max(0, (progress / max) * 100));

  return (
    <div className={clsx(styles.container, className)}>
      {(showLabel || label) && (
        <div className={styles.header}>
          {label && <span className={styles.label}>{label}</span>}
          {showLabel && (
            <span className={clsx(styles.value, 'text-mono')}>
              {progress}/{max}
            </span>
          )}
        </div>
      )}
      <div className={clsx(styles.track, styles[`size-${size}`])}>
        <div
          className={clsx(styles.fill, styles[`color-${color}`])}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
