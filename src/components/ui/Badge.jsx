import React from 'react';

const variants = {
  default: 'bg-slate-100 text-slate-700',
  primary: 'bg-[#FFF7ED] text-[#F97316]',
  success: 'bg-emerald-50 text-emerald-700',
  error: 'bg-red-50 text-red-600',
  warning: 'bg-amber-50 text-amber-700',
  info: 'bg-sky-50 text-sky-700',
  music: 'bg-violet-100 text-violet-700',
  food: 'bg-amber-100 text-amber-700',
  sports: 'bg-emerald-100 text-emerald-700',
  education: 'bg-sky-100 text-sky-700',
  arts: 'bg-pink-100 text-pink-700',
  community: 'bg-orange-100 text-orange-700',
  live: 'bg-emerald-100 text-emerald-700',
  draft: 'bg-slate-100 text-slate-600',
  past: 'bg-purple-100 text-purple-700',
};

export default function Badge({ children, variant = 'default', size = 'sm', dot = false, className = '' }) {
  const sizeClass = size === 'sm'
    ? 'px-2 py-0.5 text-xs'
    : 'px-3 py-1 text-sm';

  return (
    <span className={`inline-flex items-center gap-1 rounded-full font-bold uppercase tracking-wider ${sizeClass} ${variants[variant] || variants.default} ${className}`}>
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}
