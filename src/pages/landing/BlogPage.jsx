import React, { useState } from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { Link } from 'react-router-dom';
import { blogPosts } from '../../data/mockData';
import { formatEventDate } from '../../utils/formatDate';
import Badge from '../../components/ui/Badge';

const catTabs = ['All', 'Events', 'Guides', 'City Stories', 'Product Updates'];
const catEmoji = { Events: '🎉', Guides: '📖', 'City Stories': '🌆', 'Product Updates': '🚀' };

const postColors = ['from-violet-500 to-indigo-600','from-amber-400 to-orange-500','from-emerald-400 to-teal-600','from-rose-400 to-pink-600','from-sky-400 to-blue-600','from-orange-400 to-red-500','from-indigo-400 to-violet-600','from-teal-400 to-emerald-600'];

export default function BlogPage() {
  const [activeTab, setActiveTab] = useState('All');
  const [visible, setVisible] = useState(6);

  const filtered = activeTab === 'All' ? blogPosts : blogPosts.filter(p => p.category === activeTab);
  const featured = filtered[0];
  const rest = filtered.slice(1, visible);

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20 min-h-screen bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-10">
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">Stories from the Neighborhood</h1>
            <p className="text-slate-600 text-lg">Community guides, city stories, and product updates.</p>
          </div>

          {/* Category Tabs */}
          <div className="flex gap-2 flex-wrap justify-center mb-10">
            {catTabs.map(tab => (
              <button
                key={tab}
                onClick={() => { setActiveTab(tab); setVisible(6); }}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${activeTab === tab ? 'bg-[#F97316] text-white' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'}`}
              >
                {catEmoji[tab] || '📰'} {tab}
              </button>
            ))}
          </div>

          {/* Featured post */}
          {featured && (
            <Link to={`/blog/${featured.slug}`} className="block mb-10">
              <div className="rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-shadow bg-white border border-slate-100">
                <div className={`h-52 bg-gradient-to-br ${postColors[0]} flex items-center justify-center`}>
                  <span className="text-6xl">📰</span>
                </div>
                <div className="p-8">
                  <Badge variant="primary" className="mb-3">{featured.category}</Badge>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] mb-3">{featured.title}</h2>
                  <p className="text-slate-600 mb-4">{featured.excerpt}</p>
                  <div className="flex items-center gap-4 text-sm text-slate-500 font-mono">
                    <span>{featured.author.name}</span>
                    <span>·</span>
                    <span>{formatEventDate(featured.date)}</span>
                    <span>·</span>
                    <span>{featured.readTime} min read</span>
                  </div>
                </div>
              </div>
            </Link>
          )}

          {/* Cards grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {rest.map((post, i) => (
              <Link key={post.id} to={`/blog/${post.slug}`}>
                <div className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-shadow hover:-translate-y-1 transition-transform duration-150">
                  <div className={`h-36 bg-gradient-to-br ${postColors[i + 1]} flex items-center justify-center`}>
                    <span className="text-4xl">{catEmoji[post.category] || '📝'}</span>
                  </div>
                  <div className="p-5">
                    <Badge variant="primary" size="sm" className="mb-2">{post.category}</Badge>
                    <h3 className="font-display font-bold text-[#0F172A] mb-2 line-clamp-2">{post.title}</h3>
                    <p className="text-slate-500 text-sm mb-3 line-clamp-2">{post.excerpt}</p>
                    <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
                      <span>{post.author.name}</span>
                      <span>·</span>
                      <span>{post.readTime}m</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {visible < filtered.length && (
            <div className="text-center">
              <button onClick={() => setVisible(v => v + 3)} className="px-8 py-3 bg-white border border-slate-200 rounded-xl font-semibold text-slate-700 hover:border-[#F97316] hover:text-[#F97316] transition-colors">
                Load More
              </button>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
