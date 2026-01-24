import React from 'react';

interface GeometricPatternProps {
  variant?: 'hexagon' | 'diamond' | 'circuit';
  opacity?: number;
  className?: string;
}

export function GeometricPattern({ 
  variant = 'hexagon', 
  opacity = 0.03,
  className = '' 
}: GeometricPatternProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {variant === 'hexagon' && (
            <pattern id="hexagon-pattern" x="0" y="0" width="100" height="87" patternUnits="userSpaceOnUse">
              <path
                d="M 50 0 L 93.3 25 L 93.3 62 L 50 87 L 6.7 62 L 6.7 25 Z"
                stroke="currentColor"
                strokeWidth="1"
                fill="none"
                opacity={opacity}
              />
            </pattern>
          )}
          {variant === 'diamond' && (
            <pattern id="diamond-pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <path
                d="M 30 0 L 60 30 L 30 60 L 0 30 Z"
                stroke="currentColor"
                strokeWidth="1"
                fill="none"
                opacity={opacity}
              />
            </pattern>
          )}
          {variant === 'circuit' && (
            <pattern id="circuit-pattern" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <circle cx="0" cy="0" r="2" fill="currentColor" opacity={opacity} />
              <circle cx="80" cy="0" r="2" fill="currentColor" opacity={opacity} />
              <circle cx="0" cy="80" r="2" fill="currentColor" opacity={opacity} />
              <circle cx="40" cy="40" r="2" fill="currentColor" opacity={opacity} />
              <line x1="0" y1="0" x2="40" y2="40" stroke="currentColor" strokeWidth="1" opacity={opacity} />
              <line x1="40" y1="40" x2="80" y2="0" stroke="currentColor" strokeWidth="1" opacity={opacity} />
            </pattern>
          )}
        </defs>
        <rect
          width="100%"
          height="100%"
          fill={`url(#${variant}-pattern)`}
        />
      </svg>
    </div>
  );
}
