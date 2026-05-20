import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Download, Zap } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useEventsContext } from '../../context/EventsContext';
import { useAuth } from '../../context/AuthContext';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, BarChart, Bar } from 'recharts';
import { formatEventDate } from '../../utils/formatDate';
import { categories } from '../../utils/categories';
import toast from 'react-hot-toast';

// Generate analytics mock data
function genAreaData() {
  const data = [];
  let v = 0;
  for (let i = 14; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    v += Math.floor(Math.random() * 6);
    data.push({ date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), rsvps: v });
  }
  return data;
}

const TRAFFIC = [
  { name: 'Map Discovery', value: 42, color: '#F97316' },
  { name: 'Direct Link', value: 28, color: '#8B5CF6' },
  { name: 'Shared Link', value: 18, color: '#10B981' },
  { name: 'Digest Email', value: 12, color: '#0EA5E9' },
];

const INTERESTS = [
  { name: 'Music & Nightlife', count: 34 },
  { name: 'Food & Drinks', count: 28 },
  { name: 'Sports & Fitness', count: 19 },
  { name: 'Arts & Culture', count: 14 },
  { name: 'Education', count: 12 },
  { name: 'Community', count: 8 },
];

const ATTENDEES = [
  { name: 'Amaka Obi', rsvpDate: '2026-05-10', interests: 'Music, Food' },
  { name: 'Kweku Asante', rsvpDate: '2026-05-11', interests: 'Community, Education' },
  { name: 'Nadia Kamau', rsvpDate: '2026-05-11', interests: 'Arts, Education' },
  { name: 'Emeka Okonkwo', rsvpDate: '2026-05-12', interests: 'Sports, Community' },
  { name: 'Wanjiku Mwangi', rsvpDate: '2026-05-12', interests: 'Music, Arts' },
];

export default function EventAnalyticsPage() {
  const { id } = useParams();
  const { getEventById } = useEventsContext();
  const event = getEventById(id);
  const areaData = React.useMemo(genAreaData, []);

  if (!event) return (
    <DashboardLayout>
      <div className="flex items-center justify-center h-64">
        <div className="text-center"><div className="text-5xl mb-4">📊</div><p className="text-slate-500">Event not found</p></div>
      </div>
    </DashboardLayout>
  );

  const cat = categories.find(c => c.key === event.category);
  const totalRSVPs = event.attendees.length;
  const conversionRate = event.views > 0 ? ((totalRSVPs / event.views) * 100).toFixed(1) : '0';

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        <div className="flex items-center gap-3 mb-6">
          <Link to="/dashboard/events" className="p-2 rounded-xl hover:bg-slate-100"><ArrowLeft size={18} /></Link>
          <div>
            <h1 className="font-display text-xl font-bold text-[#0F172A]">{event.title}</h1>
            <p className="text-sm text-slate-500 font-mono">{formatEventDate(event.date)}</p>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
          {[
            { label: 'Total RSVPs', value: totalRSVPs },
            { label: 'Page Views', value: event.views },
            { label: 'Conversion', value: `${conversionRate}%` },
            { label: 'Shares', value: event.shares },
            { label: 'WhatsApp Clicks', value: Math.floor(event.shares * 0.6) },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm text-center">
              <p className="font-mono text-xl font-bold text-[#0F172A]">{s.value}</p>
              <p className="text-xs text-slate-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Area chart: RSVPs over time */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h2 className="font-display text-lg font-bold text-[#0F172A] mb-4">RSVPs Over Time</h2>
            <div style={{ width: '100%', height: 200 }}>
              <ResponsiveContainer>
                <AreaChart data={areaData}>
                  <defs>
                    <linearGradient id="rsvpGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#F97316" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#F97316" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                  <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#94A3B8' }} tickLine={false} interval={4} />
                  <YAxis tick={{ fontSize: 10, fill: '#94A3B8' }} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ borderRadius: 10, fontSize: 12 }} />
                  <Area type="monotone" dataKey="rsvps" stroke="#F97316" strokeWidth={2} fill="url(#rsvpGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Donut chart: Traffic sources */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h2 className="font-display text-lg font-bold text-[#0F172A] mb-4">Traffic Sources</h2>
            <div style={{ width: '100%', height: 200 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={TRAFFIC} dataKey="value" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3}>
                    {TRAFFIC.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Legend iconSize={8} iconType="circle" formatter={(val) => <span style={{ fontSize: 11 }}>{val}</span>} />
                  <Tooltip contentStyle={{ borderRadius: 10, fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Horizontal bar: Attendee interests */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 mb-6">
          <h2 className="font-display text-lg font-bold text-[#0F172A] mb-4">Attendee Interests</h2>
          <div style={{ width: '100%', height: 220 }}>
            <ResponsiveContainer>
              <BarChart data={INTERESTS} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 10, fill: '#94A3B8' }} tickLine={false} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: '#64748B' }} tickLine={false} axisLine={false} width={120} />
                <Tooltip contentStyle={{ borderRadius: 10, fontSize: 12 }} />
                <Bar dataKey="count" fill="#F97316" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Attendee list */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden mb-6">
          <div className="flex items-center justify-between p-5 border-b border-slate-100">
            <h2 className="font-display text-lg font-bold text-[#0F172A]">Attendee List</h2>
            <button
              onClick={() => toast.success('CSV downloaded (demo)')}
              className="flex items-center gap-2 text-sm text-[#F97316] font-semibold hover:underline"
            >
              <Download size={14} /> Export CSV
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  {['Attendee', 'RSVP Date', 'Interests'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {ATTENDEES.map(a => (
                  <tr key={a.name} className="hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-[#FFF7ED] flex items-center justify-center text-xs font-bold text-[#F97316]">{a.name[0]}</div>
                        <span className="font-medium text-[#0F172A]">{a.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-500">{a.rsvpDate}</td>
                    <td className="px-4 py-3 text-xs text-slate-500">{a.interests}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Promote CTA */}
        <div className="bg-gradient-to-r from-[#F97316] to-[#FBBF24] rounded-2xl p-6 text-white">
          <h3 className="font-display text-xl font-bold mb-2">Boost this event&apos;s reach</h3>
          <p className="text-white/80 text-sm mb-4">Get more RSVPs with a featured listing or digest inclusion.</p>
          <Link to="/dashboard/promote"><button className="bg-white text-[#F97316] font-bold text-sm px-5 py-2.5 rounded-xl hover:bg-orange-50 transition-colors flex items-center gap-2"><Zap size={15} /> Promote This Event</button></Link>
        </div>
      </div>
    </DashboardLayout>
  );
}
