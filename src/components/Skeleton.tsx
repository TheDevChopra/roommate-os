import clsx from 'clsx';
import styles from './Skeleton.module.css';

interface SkeletonProps {
  className?: string;
  variant?: 'rectangular' | 'circular' | 'text';
  width?: string | number;
  height?: string | number;
}

export default function Skeleton({ className, variant = 'rectangular', width, height }: SkeletonProps) {
  const inlineStyles = {
    width: width,
    height: height,
  };

  return (
    <div 
      className={clsx(styles.skeleton, styles[`variant-${variant}`], className)}
      style={inlineStyles}
    />
  );
}
