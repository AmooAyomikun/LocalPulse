import React from 'react';

export default function Card({ children, className = '', hover = false, onClick, padding = true }) {
  return (
    <div
      onClick={onClick}
      className={[
        'bg-white rounded-2xl border border-slate-100 shadow-sm',
        hover ? 'hover:shadow-md hover:border-slate-200 cursor-pointer transition-all duration-150' : '',
        padding ? 'p-5' : '',
        className,
      ].join(' ')}
    >
      {children}
    </div>
  );
}
