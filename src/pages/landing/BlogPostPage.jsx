import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { blogPosts } from '../../data/mockData';
import { formatEventDate } from '../../utils/formatDate';
import Badge from '../../components/ui/Badge';
import { Share2, Link as LinkIcon } from 'lucide-react';
import toast from 'react-hot-toast';

const postColors = ['from-violet-500 to-indigo-600','from-amber-400 to-orange-500','from-emerald-400 to-teal-600','from-rose-400 to-pink-600','from-sky-400 to-blue-600','from-orange-400 to-red-500','from-indigo-400 to-violet-600','from-teal-400 to-emerald-600'];

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = blogPosts.find(p => p.slug === slug);
  const related = blogPosts.filter(p => p.slug !== slug && p.category === post?.category).slice(0, 3);

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">📭</div>
            <h1 className="font-display text-2xl font-bold text-[#0F172A] mb-2">Post not found</h1>
            <Link to="/blog" className="text-[#F97316] hover:underline">← Back to Blog</Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const idx = blogPosts.indexOf(post);

  const paragraphs = [
    post.content,
    `LocalPulse is changing how urban residents across Africa discover community events. The platform's map-first approach puts hyperlocal discovery at the forefront, connecting neighbors in ways that traditional social media never could.`,
    `"The first time I used LocalPulse, I found three events happening within 2 kilometers of my house that I never would have known about," says Amaka, a 28-year-old Lagos resident. "Now I use it every Thursday to plan my weekend."`,
    `The platform continues to grow rapidly, with new events added daily across Lagos, Accra, and Nairobi. Organizers report that LocalPulse's radius-based discovery consistently outperforms traditional social media for local event promotion.`,
    `As the platform expands, one thing remains central to its mission: the belief that the best events happen close to home, and that everyone deserves a simple, beautiful way to find them.`,
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        {/* Hero */}
        <div className={`h-64 sm:h-80 bg-gradient-to-br ${postColors[idx % postColors.length]} flex items-center justify-center`}>
          <span className="text-7xl">📰</span>
        </div>

        {/* Article */}
        <div className="max-w-3xl mx-auto px-4 py-12">
          <div className="mb-6">
            <Badge variant="primary" className="mb-4">{post.category}</Badge>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] mb-4">{post.title}</h1>
            <div className="flex items-center gap-4 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-[#FFF7ED] rounded-full flex items-center justify-center text-base">👤</div>
                <span className="font-medium text-[#0F172A]">{post.author.name}</span>
              </div>
              <span>·</span>
              <span className="font-mono">{formatEventDate(post.date)}</span>
              <span>·</span>
              <span>{post.readTime} min read</span>
            </div>
          </div>

          {/* Share */}
          <div className="flex gap-2 mb-8 pb-8 border-b border-slate-100">
            <button className="flex items-center gap-2 px-4 py-2 bg-sky-500 text-white rounded-xl text-sm font-medium hover:bg-sky-600 transition-colors">
              <Share2 size={15} /> Share on X
            </button>
            <button
              onClick={() => { navigator.clipboard.writeText(window.location.href); toast.success('Link copied!'); }}
              className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-200 transition-colors"
            >
              <LinkIcon size={15} /> Copy Link
            </button>
          </div>

          {/* Body */}
          <div className="prose-body space-y-5">
            {paragraphs.map((p, i) => (
              <p key={i} className={`text-slate-700 leading-relaxed ${i === 0 ? 'text-xl font-medium text-[#0F172A]' : 'text-base'}`}>
                {p}
              </p>
            ))}
            {/* Pull quote */}
            <blockquote className="border-l-4 border-[#F97316] pl-6 py-2 my-8 bg-[#FFF7ED] rounded-r-xl">
              <p className="font-display text-xl font-bold text-[#0F172A] italic">
                "The best events happen close to home. LocalPulse makes sure you never miss them."
              </p>
            </blockquote>
            <p className="text-slate-700 leading-relaxed">
              Whether you&apos;re looking for your next Friday night adventure or planning a community event, LocalPulse connects you with the pulse of your neighborhood — one pin at a time.
            </p>
          </div>

          {/* Reactions */}
          <div className="mt-12 p-6 bg-slate-50 rounded-2xl border border-slate-100">
            <p className="font-semibold text-[#0F172A] mb-4">Reactions</p>
            <div className="flex gap-3">
              {[['❤️', 24], ['👏', 18], ['🔥', 12], ['💡', 8]].map(([emoji, count]) => (
                <button key={emoji} className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-full border border-slate-200 hover:border-[#F97316] transition-colors text-sm">
                  {emoji} <span className="font-mono text-slate-500">{count}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="bg-[#F8FAFC] py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="font-display text-2xl font-bold text-[#0F172A] mb-6">Related stories</h2>
              <div className="grid sm:grid-cols-3 gap-6">
                {related.map((rp, i) => (
                  <Link key={rp.id} to={`/blog/${rp.slug}`}>
                    <div className="bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-md transition-shadow">
                      <div className={`h-28 bg-gradient-to-br ${postColors[(blogPosts.indexOf(rp)) % postColors.length]} flex items-center justify-center`}>
                        <span className="text-3xl">📝</span>
                      </div>
                      <div className="p-4">
                        <p className="font-bold text-[#0F172A] text-sm">{rp.title}</p>
                        <p className="text-xs text-slate-400 mt-1 font-mono">{rp.readTime}m · {rp.author.name}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
