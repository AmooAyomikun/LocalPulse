import React, { forwardRef } from 'react';

const Input = forwardRef(function Input({
  label, error, hint, icon, iconRight, className = '',
  textarea = false, rows = 4, ...props
}, ref) {
  const base = `w-full px-4 py-2.5 rounded-xl border bg-white font-sans text-sm text-[#0F172A]
    placeholder:text-slate-400 transition-all duration-150
    focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent
    disabled:opacity-50 disabled:bg-slate-50
    ${error ? 'border-red-400 bg-red-50' : 'border-slate-200 hover:border-slate-300'}
    ${icon ? 'pl-10' : ''}
    ${iconRight ? 'pr-10' : ''}
    ${className}`;

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-semibold text-[#0F172A] mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
            {icon}
          </span>
        )}
        {textarea ? (
          <textarea ref={ref} rows={rows} className={base} {...props} />
        ) : (
          <input ref={ref} className={base} {...props} />
        )}
        {iconRight && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
            {iconRight}
          </span>
        )}
      </div>
      {error && <p className="mt-1 text-xs text-red-500 font-medium">{error}</p>}
      {hint && !error && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </div>
  );
});

export default Input;
