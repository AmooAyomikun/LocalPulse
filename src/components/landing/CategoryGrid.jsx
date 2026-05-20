import React from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../../utils/categories';

const counts = { music: 248, food: 183, sports: 124, education: 97, arts: 62, community: 89 };

export default function CategoryGrid() {
  return (
    <section className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#0F172A] mb-4">
            Every kind of event, right around the corner
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            From midnight concerts to Saturday markets — browse by what moves you.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {categories.map(cat => (
            <Link key={cat.key} to={`/explore?category=${cat.key}`}>
              <div
                className="group relative rounded-2xl p-6 cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-lg border border-transparent hover:border-opacity-50"
                style={{ background: cat.bg, borderColor: cat.color }}
              >
                <div className="text-4xl mb-3">{cat.emoji}</div>
                <h3 className="font-display text-lg font-bold text-[#0F172A] mb-1">{cat.label}</h3>
                <p className="text-xs font-mono text-slate-500">{counts[cat.key]} events this month</p>
                <div
                  className="absolute bottom-0 right-0 w-16 h-16 rounded-tl-full opacity-20"
                  style={{ background: cat.color }}
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
