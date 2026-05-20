import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Calendar, Users, Eye, Plus, Zap, BarChart2 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import { useEventsContext } from '../../context/EventsContext';
import { formatEventDate, formatEventTime } from '../../utils/formatDate';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { categories } from '../../utils/categories';

function StatCard({ label, value, delta, icon, color }) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm text-slate-500 font-medium">{label}</p>
        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: color + '20', color }}>
          {icon}
        </div>
      </div>
      <p className="font-mono text-2xl font-bold text-[#0F172A] mb-1">{value}</p>
      <p className="text-xs text-emerald-600 font-semibold">{delta}</p>
    </div>
  );
}

// Generate 30-day RSVP chart data
function generateChartData() {
  const data = [];
  let total = 12;
  for (let i = 29; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    total += Math.floor(Math.random() * 8) - 1;
    data.push({
      date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      rsvps: Math.max(0, total),
    });
  }
  return data;
}

const chartData = generateChartData();

export default function DashboardHome() {
  const { user } = useAuth();
  const { getEventsByOrganizer } = useEventsContext();
  const myEvents = getEventsByOrganizer(user?.id || 'u_002');
  const totalRSVPs = myEvents.reduce((sum, e) => sum + e.attendees.length, 0);
  const upcomingEvents = myEvents.filter(e => new Date(e.date) >= new Date());

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="font-display text-2xl font-bold text-[#0F172A]">Welcome back, {user?.name?.split(' ')[0]} 👋</h1>
          <p className="text-slate-500 mt-1">Here&apos;s what&apos;s happening with your events.</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard label="Total RSVPs" value="1,240" delta="↑ 12% vs last month" icon={<Users size={18} />} color="#F97316" />
          <StatCard label="Events Published" value={myEvents.length} delta="↑ 2 this month" icon={<Calendar size={18} />} color="#8B5CF6" />
          <StatCard label="Avg Attendance Rate" value="74%" delta="↑ 6% vs last month" icon={<TrendingUp size={18} />} color="#10B981" />
          <StatCard label="Profile Views (30d)" value="3,820" delta="↑ 24% vs last month" icon={<Eye size={18} />} color="#0EA5E9" />
        </div>

        <div className="grid lg:grid-cols-[1fr_300px] gap-6 mb-8">
          {/* Upcoming events table */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <h2 className="font-display text-lg font-bold text-[#0F172A]">Upcoming Events</h2>
              <Link to="/dashboard/events" className="text-sm text-[#F97316] font-semibold hover:underline">View all →</Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    {['Event', 'Date', 'RSVPs', 'Status', 'Actions'].map(h => (
                      <th key={h} className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {upcomingEvents.slice(0, 5).map(e => {
                    const cat = categories.find(c => c.key === e.category);
                    return (
                      <tr key={e.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{cat?.emoji}</span>
                            <span className="font-medium text-[#0F172A] truncate max-w-[120px]">{e.title}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-slate-500 whitespace-nowrap">{formatEventDate(e.date)}</td>
                        <td className="px-4 py-3 font-mono text-xs whitespace-nowrap">{e.attendees.length}{e.maxAttendees ? `/${e.maxAttendees}` : ''}</td>
                        <td className="px-4 py-3"><Badge variant={e.status} size="sm">{e.status}</Badge></td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            <Link to={`/dashboard/events/${e.id}`} className="text-xs text-[#F97316] hover:underline whitespace-nowrap">Analytics</Link>
                            <Link to={`/events/${e.id}/edit`} className="text-xs text-slate-500 hover:underline">Edit</Link>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {upcomingEvents.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-slate-400 text-sm mb-3">No upcoming events</p>
                  <Link to="/events/create"><Button variant="primary" size="sm" icon={<Plus size={14} />}>Create Event</Button></Link>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions + Activity */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
              <h2 className="font-display text-lg font-bold text-[#0F172A] mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <Link to="/events/create"><Button variant="primary" fullWidth icon={<Plus size={16} />}>Create New Event</Button></Link>
                <Link to="/dashboard/promote"><Button variant="secondary" fullWidth icon={<Zap size={16} />}>Promote an Event</Button></Link>
                <Link to="/dashboard/events"><Button variant="ghost" fullWidth icon={<BarChart2 size={16} />}>View Analytics</Button></Link>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
              <h2 className="font-semibold text-[#0F172A] mb-3">Recent RSVPs</h2>
              <div className="space-y-2">
                {['Amaka O.','Kweku A.','Nadia K.','Emeka O.','Wanjiku M.'].map((name, i) => (
                  <div key={name} className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-[#FFF7ED] flex items-center justify-center text-sm font-bold text-[#F97316]">{name[0]}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-[#0F172A]">{name}</p>
                      <p className="text-xs text-slate-400">RSVP&apos;d {i + 1}h ago</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RSVPs Line Chart */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h2 className="font-display text-lg font-bold text-[#0F172A] mb-5">RSVPs Over Last 30 Days</h2>
          <div style={{ width: '100%', height: 220 }}>
            <ResponsiveContainer>
              <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94A3B8' }} tickLine={false} interval={6} />
                <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #E2E8F0', fontSize: 12 }} />
                <Line type="monotone" dataKey="rsvps" stroke="#F97316" strokeWidth={2.5} dot={false} activeDot={{ r: 5, fill: '#F97316' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
