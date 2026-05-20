import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Button from '../ui/Button';
import toast from 'react-hot-toast';

export default function DigestCTA() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) { toast.error('Enter a valid email'); return; }
    setSubmitted(true);
    toast.success('You\'re subscribed! 🎉');
  };

  return (
    <section className="py-20" style={{ background: 'linear-gradient(135deg, #F97316 0%, #FB923C 50%, #FBBF24 100%)' }}>
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-4">
          Never miss a Friday night again.
        </h2>
        <p className="text-white/80 text-lg mb-8">
          Get a curated digest of the best events in your neighborhood every Thursday. Unsubscribe anytime.
        </p>
        {submitted ? (
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-white font-semibold text-lg">
            ✅ You&apos;re on the list! Check your inbox Thursday.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="flex-1 px-5 py-3.5 rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-white text-[#0F172A] text-base"
            />
            <Button type="submit" variant="secondary" size="lg" iconRight={<ArrowRight size={18} />}>
              Subscribe
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
