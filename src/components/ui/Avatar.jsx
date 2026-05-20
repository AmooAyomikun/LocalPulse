import React from 'react';

const sizes = { sm: 'w-7 h-7 text-xs', md: 'w-10 h-10 text-sm', lg: 'w-14 h-14 text-base', xl: 'w-20 h-20 text-xl' };

export default function Avatar({ src, name = '', size = 'md', className = '', onClick }) {
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  const colors = ['bg-violet-500','bg-emerald-500','bg-sky-500','bg-amber-500','bg-rose-500','bg-indigo-500'];
  const colorIdx = name.charCodeAt(0) % colors.length;

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        onClick={onClick}
        className={`${sizes[size]} rounded-full object-cover flex-shrink-0 ${onClick ? 'cursor-pointer' : ''} ${className}`}
      />
    );
  }

  return (
    <div
      onClick={onClick}
      className={`${sizes[size]} ${colors[colorIdx]} rounded-full flex items-center justify-center text-white font-bold flex-shrink-0 ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {initials || '?'}
    </div>
  );
}
