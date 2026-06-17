import React from 'react';
import clsx from 'clsx';
import styles from './AvatarGroup.module.css';

interface Avatar {
  seed: string;
  name: string;
}

interface AvatarGroupProps {
  avatars: Avatar[];
  limit?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function AvatarGroup({ avatars, limit = 3, size = 'md', className }: AvatarGroupProps) {
  const visibleAvatars = avatars.slice(0, limit);
  const excess = avatars.length - limit;

  return (
    <div className={clsx(styles.group, className)}>
      {visibleAvatars.map((avatar, idx) => (
        <div 
          key={idx} 
          className={clsx(styles.avatar, styles[`size-${size}`])}
          style={{ zIndex: limit - idx }}
          title={avatar.name}
        >
          <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${avatar.seed}`} alt={avatar.name} />
        </div>
      ))}
      {excess > 0 && (
        <div 
          className={clsx(styles.excess, styles[`size-${size}`])}
          style={{ zIndex: 0 }}
        >
          +{excess}
        </div>
      )}
    </div>
  );
}
