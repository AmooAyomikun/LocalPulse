import React from 'react';

export default function PageWrapper({ children, className = '', noPad = false }) {
  return (
    <div className={`max-w-7xl mx-auto w-full ${noPad ? '' : 'px-4 sm:px-6 lg:px-8 py-8'} ${className}`}>
      {children}
    </div>
  );
}
