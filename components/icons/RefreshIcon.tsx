
import React from 'react';

export const RefreshIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    fill="none" 
    viewBox="0 0 24 24" 
    stroke="currentColor" 
    {...props}
  >
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      strokeWidth={2} 
      d="M20 11a8.1 8.1 0 00-15.5-2m-.5-4v4h4m.5 4a8.1 8.1 0 0015.5 2m.5 4v-4h-4" 
    />
  </svg>
);
