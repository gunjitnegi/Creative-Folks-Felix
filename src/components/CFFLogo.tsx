import React from 'react';

interface CFFLogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

/**
 * CFF logo — the purple flower mark.
 * Uses inline SVG for crisp rendering at all sizes.
 */
const CFFLogo: React.FC<CFFLogoProps> = ({ className = '', size = 32, showText = false }) => (
  <span className={`cff-logo-wrap ${className}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="440 340 200 200"
      width={size}
      height={size}
      aria-label="Creative Folks Felix logo"
    >
      <path fill="#8f65e9" d="M538.8,465.62c16.86-5.01,33.22-6.62,49.4.79,12.66,5.8,20.71,18.52,19.55,30.36-1.38,14.11-9.89,24.39-23.28,28.12-13.22,3.68-26.22-2.45-34.01-16.36-7.31-13.05-10.09-27.39-11.66-42.91Z"/>
      <path fill="#8f65e9" d="M533.24,467.1c-4.13,13.25-7.14,26.84-12.56,39.38-8.21,18.98-27.15,24.44-44.38,14.24-18.59-11.02-18.56-37.28.07-50.68,14.03-10.09,39.68-11.85,56.87-2.94Z"/>
      <path fill="#8f65e9" d="M535.3,350.02c17.08.06,30.05,12.96,29.98,29.81-.07,16.39-13.7,29.77-30.36,29.81-16.88.04-30.51-13.66-30.32-30.47.19-16.62,13.44-29.21,30.7-29.15Z"/>
      <path fill="#8f65e9" d="M514.26,446c-15.76,6.84-30.66,10.9-46.35,3.99-19.09-8.4-25.26-35.29-11.74-51.17,6.92-8.13,16.17-9.26,25.86-6.76,10.62,2.73,17.2,10.73,16.94,20.93-.35,13.77,4.6,24.08,15.29,33.02Z"/>
      <path fill="#8f65e9" d="M555.17,447.19c2.39-2.83,3.5-4.32,4.79-5.64,7.01-7.09,10.7-14.89,10.36-25.57-.47-14.69,9.63-24.3,23.51-25.06,13.42-.73,23.11,7.98,25.9,22.27,4.23,21.71-9.65,42.59-39.56,40-7.97-.69-15.73-3.71-25-6.01Z"/>
    </svg>
    {showText && <span className="cff-logo-text" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem' }}>Creative Folks Felix</span>}
  </span>
);

export default CFFLogo;
