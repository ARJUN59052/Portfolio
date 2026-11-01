import React from 'react';

interface SpiderManLogoProps {
  className?: string;
  size?: number;
}

const SpiderManLogo: React.FC<SpiderManLogoProps> = ({ className = '', size = 32 }) => {
  return (
    <img
      src="/Spider-Man-Emblem.png"
      alt="Spider-Man Emblem"
      width={size}
      height={size}
      className={`object-contain drop-shadow-[0_0_12px_rgba(255,23,68,0.85)] ${className}`}
      style={{ width: `${size}px`, height: `${size}px` }}
    />
  );
};

export default SpiderManLogo;
