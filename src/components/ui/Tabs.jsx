import React from 'react';

export default function Tabs({ tabs, activeTab, onChange, variant = 'underline' }) {
  if (variant === 'pill') {
    return (
      <div className="flex gap-2 flex-wrap">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => onChange(tab.key)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-150 ${
              activeTab === tab.key
                ? 'bg-[#F97316] text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {tab.icon && <span className="mr-1">{tab.icon}</span>}
            {tab.label}
            {tab.count !== undefined && (
              <span className={`ml-1.5 px-1.5 py-0.5 rounded-full text-xs ${activeTab === tab.key ? 'bg-white/30' : 'bg-slate-200'}`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="flex gap-1 border-b border-slate-200">
      {tabs.map(tab => (
        <button
          key={tab.key}
          onClick={() => onChange(tab.key)}
          className={`px-4 py-3 text-sm font-semibold transition-all duration-150 border-b-2 -mb-px ${
            activeTab === tab.key
              ? 'border-[#F97316] text-[#F97316]'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          {tab.icon && <span className="mr-1">{tab.icon}</span>}
          {tab.label}
          {tab.count !== undefined && (
            <span className="ml-1.5 text-xs text-slate-400">({tab.count})</span>
          )}
        </button>
      ))}
    </div>
  );
}
