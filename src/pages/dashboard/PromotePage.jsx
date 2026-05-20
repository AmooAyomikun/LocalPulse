import React, { useState } from 'react';
import { Check, ChevronRight } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import { useEventsContext } from '../../context/EventsContext';
import Button from '../../components/ui/Button';
import toast from 'react-hot-toast';

const BOOST_TYPES = [
  { key: 'pin', label: 'Pin to Top', desc: 'Event appears first in list results for your radius', duration: '3 days', price: '₦1,500', icon: '📌' },
  { key: 'featured', label: 'Featured Badge', desc: "Orange 'Featured' badge on map pin and event card", duration: '7 days', price: '₦3,000', icon: '⭐' },
  { key: 'digest', label: 'Digest Inclusion', desc: "Guaranteed spot in next week's email digest blast", duration: '1 week', price: '₦5,000', icon: '📧' },
];

export default function PromotePage() {
  const { user } = useAuth();
  const { getEventsByOrganizer } = useEventsContext();
  const [step, setStep] = useState(0);
  const [selectedEvent, setSelectedEvent] = useState('');
  const [selectedBoost, setSelectedBoost] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const myEvents = getEventsByOrganizer(user?.id || 'u_002').filter(e => e.status === 'live');
  const boost = BOOST_TYPES.find(b => b.key === selectedBoost);
  const event = myEvents.find(e => e.id === selectedEvent);

  const handleConfirm = () => {
    setConfirmed(true);
    toast.success(`Boost activated! ${boost?.label} is live 🚀`);
  };

  if (confirmed) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[70vh]">
          <div className="text-center max-w-sm">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">🚀</div>
            <h2 className="font-display text-2xl font-bold text-[#0F172A] mb-3">Boost Activated!</h2>
            <p className="text-slate-600 mb-2">
              <span className="font-bold">{boost?.label}</span> is now live for <span className="font-bold">{event?.title}</span>.
            </p>
            <p className="text-sm text-slate-500 mb-8">Duration: {boost?.duration}. We&apos;ll notify you when it expires.</p>
            <Button variant="primary" onClick={() => { setConfirmed(false); setStep(0); setSelectedEvent(''); setSelectedBoost(''); }}>
              Promote Another Event
            </Button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8 max-w-2xl">
        <h1 className="font-display text-2xl font-bold text-[#0F172A] mb-2">Promotion Tools</h1>
        <p className="text-slate-500 mb-8">Boost your event&apos;s visibility and reach more people in your neighborhood.</p>

        {/* Progress */}
        <div className="flex items-center gap-3 mb-8">
          {['Choose Event', 'Choose Boost', 'Confirm'].map((label, i) => (
            <React.Fragment key={label}>
              <div className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold transition-all ${i <= step ? 'bg-[#F97316] text-white' : 'bg-slate-200 text-slate-400'}`}>
                  {i < step ? <Check size={14} /> : i + 1}
                </div>
                <span className={`text-sm font-medium hidden sm:block ${i === step ? 'text-[#0F172A]' : 'text-slate-400'}`}>{label}</span>
              </div>
              {i < 2 && <div className={`flex-1 h-0.5 ${i < step ? 'bg-[#F97316]' : 'bg-slate-200'}`} />}
            </React.Fragment>
          ))}
        </div>

        {/* Step 1: Choose Event */}
        {step === 0 && (
          <div>
            <h2 className="font-display text-xl font-bold text-[#0F172A] mb-4">Choose an Event</h2>
            {myEvents.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl border border-slate-100">
                <p className="text-slate-500 mb-3">No live events to promote</p>
                <Button variant="primary" onClick={() => {}}>Create an Event First</Button>
              </div>
            ) : (
              <div className="space-y-3">
                {myEvents.map(e => (
                  <button
                    key={e.id}
                    onClick={() => setSelectedEvent(e.id)}
                    className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${selectedEvent === e.id ? 'border-[#F97316] bg-[#FFF7ED]' : 'border-slate-200 bg-white hover:border-slate-300'}`}
                  >
                    <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-xl flex-shrink-0">🎵</div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-[#0F172A] truncate">{e.title}</p>
                      <p className="text-xs text-slate-500 font-mono">{e.attendees.length} RSVPs</p>
                    </div>
                    {selectedEvent === e.id && <Check size={18} className="text-[#F97316] flex-shrink-0" />}
                  </button>
                ))}
                <Button variant="primary" disabled={!selectedEvent} onClick={() => setStep(1)} iconRight={<ChevronRight size={16} />} className="mt-4">
                  Next
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Step 2: Choose Boost */}
        {step === 1 && (
          <div>
            <h2 className="font-display text-xl font-bold text-[#0F172A] mb-4">Choose a Boost Type</h2>
            <div className="space-y-4">
              {BOOST_TYPES.map(b => (
                <button
                  key={b.key}
                  onClick={() => setSelectedBoost(b.key)}
                  className={`w-full flex items-start gap-4 p-5 rounded-xl border-2 text-left transition-all ${selectedBoost === b.key ? 'border-[#F97316] bg-[#FFF7ED]' : 'border-slate-200 bg-white hover:border-slate-300'}`}
                >
                  <span className="text-3xl">{b.icon}</span>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-[#0F172A]">{b.label}</span>
                      <span className="font-mono font-bold text-[#F97316]">{b.price}</span>
                    </div>
                    <p className="text-sm text-slate-600 mb-1">{b.desc}</p>
                    <p className="text-xs text-slate-400 font-mono">Duration: {b.duration}</p>
                  </div>
                  {selectedBoost === b.key && <Check size={18} className="text-[#F97316] flex-shrink-0 mt-1" />}
                </button>
              ))}
            </div>
            <div className="flex gap-3 mt-6">
              <Button variant="secondary" onClick={() => setStep(0)}>Back</Button>
              <Button variant="primary" disabled={!selectedBoost} onClick={() => setStep(2)} iconRight={<ChevronRight size={16} />}>
                Next
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Confirm */}
        {step === 2 && boost && event && (
          <div>
            <h2 className="font-display text-xl font-bold text-[#0F172A] mb-6">Confirm Your Boost</h2>
            <div className="bg-white rounded-2xl border border-slate-200 p-5 mb-6">
              <div className="space-y-3">
                {[
                  ['Event', event.title],
                  ['Boost Type', `${boost.icon} ${boost.label}`],
                  ['Duration', boost.duration],
                  ['Estimated Reach', '2,400 – 3,800 people in your radius'],
                  ['Price', boost.price],
                ].map(([label, val]) => (
                  <div key={label} className="flex justify-between text-sm">
                    <span className="text-slate-500">{label}</span>
                    <span className="font-semibold text-[#0F172A] text-right max-w-[60%]">{val}</span>
                  </div>
                ))}
                <div className="pt-3 mt-3 border-t border-slate-100 flex justify-between font-bold">
                  <span>Total</span>
                  <span className="text-[#F97316] font-mono">{boost.price}</span>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setStep(1)}>Back</Button>
              <Button variant="primary" onClick={handleConfirm} icon={<Check size={16} />}>Confirm Boost</Button>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
