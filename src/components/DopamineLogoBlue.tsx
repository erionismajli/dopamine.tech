import React from 'react';

interface DopamineLogoBlueProps {
  size?: number;
  variant?: 'default' | 'light';
  className?: string;
}

export function DopamineLogoBlue({ 
  size = 100, 
  variant = 'default',
  className = '' 
}: DopamineLogoBlueProps) {
  const primaryColor = variant === 'light' ? '#F8FAFC' : '#1e40af';
  const accentColor = variant === 'light' ? '#93c5fd' : '#60a5fa';
  
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Outer ring */}
      <circle
        cx="50"
        cy="50"
        r="38"
        stroke={accentColor}
        strokeWidth="1.5"
        opacity="0.4"
      />
      
      {/* Central hexagon */}
      <path
        d="M 50 28 L 69 39 L 69 61 L 50 72 L 31 61 L 31 39 Z"
        stroke={primaryColor}
        strokeWidth="2.5"
        fill="none"
        strokeLinejoin="round"
      />
      
      {/* Inner diamond form */}
      <path
        d="M 50 40 L 60 50 L 50 60 L 40 50 Z"
        fill={primaryColor}
      />
      
      {/* Connection nodes */}
      <circle cx="50" cy="28" r="3" fill={accentColor} />
      <circle cx="69" cy="39" r="3" fill={accentColor} />
      <circle cx="69" cy="61" r="3" fill={accentColor} />
      
      {/* Accent lines */}
      <line
        x1="31"
        y1="39"
        x2="26"
        y2="36"
        stroke={accentColor}
        strokeWidth="1.5"
        opacity="0.5"
      />
      <line
        x1="31"
        y1="61"
        x2="26"
        y2="64"
        stroke={accentColor}
        strokeWidth="1.5"
        opacity="0.5"
      />
      <line
        x1="50"
        y1="72"
        x2="50"
        y2="78"
        stroke={accentColor}
        strokeWidth="1.5"
        opacity="0.5"
      />
    </svg>
  );
}
