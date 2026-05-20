import React from 'react';

const variants = {
  primary: 'bg-[#F97316] hover:bg-[#FB923C] text-white shadow-sm hover:shadow-md',
  secondary: 'bg-white hover:bg-slate-50 text-[#0F172A] border border-slate-200 hover:border-slate-300 shadow-sm',
  ghost: 'bg-transparent hover:bg-slate-100 text-[#0F172A]',
  danger: 'bg-[#EF4444] hover:bg-red-600 text-white shadow-sm',
  outline: 'bg-transparent border border-[#F97316] text-[#F97316] hover:bg-[#FFF7ED]',
};

const sizes = {
  sm: 'px-3 py-1.5 text-sm font-semibold rounded-lg',
  md: 'px-5 py-2.5 text-sm font-semibold rounded-xl',
  lg: 'px-6 py-3 text-base font-semibold rounded-xl',
  xl: 'px-8 py-4 text-base font-semibold rounded-2xl',
};

export default function Button({
  children, variant = 'primary', size = 'md',
  className = '', disabled = false, loading = false,
  icon, iconRight, fullWidth = false, ...props
}) {
  return (
    <button
      className={[
        'inline-flex items-center justify-center gap-2 transition-all duration-150 cursor-pointer',
        'focus-visible:outline-2 focus-visible:outline-[#F97316] focus-visible:outline-offset-2',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        fullWidth ? 'w-full' : '',
        className,
      ].join(' ')}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : icon ? (
        <span className="flex-shrink-0">{icon}</span>
      ) : null}
      {children}
      {iconRight && !loading && <span className="flex-shrink-0">{iconRight}</span>}
    </button>
  );
}
