import React from 'react';

interface IconProps {
  className?: string;
}

/* Pixel-grid stepped trail & compass mark for Jejak */
export const TrailMark: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <rect x="2" y="11" width="3" height="3" fill="currentColor" />
    <rect x="5" y="9" width="2" height="2" fill="currentColor" />
    <rect x="7" y="7" width="3" height="3" fill="#22C58B" stroke="currentColor" strokeWidth="1" />
    <rect x="10" y="5" width="2" height="2" fill="currentColor" />
    <rect x="11" y="2" width="3" height="3" fill="currentColor" />
  </svg>
);

export const SearchIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <rect x="4" y="2" width="5" height="2" fill="currentColor" />
    <rect x="2" y="4" width="2" height="5" fill="currentColor" />
    <rect x="9" y="4" width="2" height="5" fill="currentColor" />
    <rect x="4" y="9" width="5" height="2" fill="currentColor" />
    <rect x="10" y="10" width="2" height="2" fill="currentColor" />
    <rect x="12" y="12" width="2" height="2" fill="currentColor" />
  </svg>
);

export const ShieldIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <rect x="3" y="2" width="10" height="2" fill="currentColor" />
    <rect x="2" y="4" width="2" height="6" fill="currentColor" />
    <rect x="12" y="4" width="2" height="6" fill="currentColor" />
    <rect x="4" y="10" width="2" height="2" fill="currentColor" />
    <rect x="10" y="10" width="2" height="2" fill="currentColor" />
    <rect x="6" y="12" width="4" height="2" fill="currentColor" />
    <rect x="6" y="7" width="2" height="2" fill="#0A6B3B" />
    <rect x="8" y="5" width="2" height="2" fill="#0A6B3B" />
  </svg>
);

export const CloseIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <rect x="3" y="3" width="2" height="2" fill="currentColor" />
    <rect x="5" y="5" width="2" height="2" fill="currentColor" />
    <rect x="7" y="7" width="2" height="2" fill="currentColor" />
    <rect x="9" y="9" width="2" height="2" fill="currentColor" />
    <rect x="11" y="11" width="2" height="2" fill="currentColor" />
    <rect x="11" y="3" width="2" height="2" fill="currentColor" />
    <rect x="9" y="5" width="2" height="2" fill="currentColor" />
    <rect x="5" y="9" width="2" height="2" fill="currentColor" />
    <rect x="3" y="11" width="2" height="2" fill="currentColor" />
  </svg>
);

export const CheckIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <rect x="2" y="8" width="2" height="2" fill="currentColor" />
    <rect x="4" y="10" width="2" height="2" fill="currentColor" />
    <rect x="6" y="8" width="2" height="2" fill="currentColor" />
    <rect x="8" y="6" width="2" height="2" fill="currentColor" />
    <rect x="10" y="4" width="2" height="2" fill="currentColor" />
    <rect x="12" y="2" width="2" height="2" fill="currentColor" />
  </svg>
);

export const AlertIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <rect x="7" y="2" width="2" height="2" fill="currentColor" />
    <rect x="6" y="4" width="4" height="6" fill="currentColor" />
    <rect x="7" y="12" width="2" height="2" fill="currentColor" />
  </svg>
);
