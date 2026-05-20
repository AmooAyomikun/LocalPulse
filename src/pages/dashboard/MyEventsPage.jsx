import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Trash2, BarChart2, Edit2, ChevronUp, ChevronDown } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import { useEventsContext } from '../../context/EventsContext';
import { formatEventDate } from '../../utils/formatDate';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { categories } from '../../utils/categories';
import toast from 'react-hot-toast';

const FILTER_TABS = ['All', 'Live', 'Past', 'Draft'];

export default function MyEventsPage() {
  const { user } = useAuth();
  const { getEventsByOrganizer, deleteEvent } = useEventsContext();
  const [tab, setTab] = useState('All');
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState('date');
  const [sortDir, setSortDir] = useState('asc');
  const [selected, setSelected] = useState([]);

  const allEvents = getEventsByOrganizer(user?.id || 'u_002');

  const filtered = useMemo(() => {
    let res = [...allEvents];
    if (tab !== 'All') res = res.filter(e => e.status.toLowerCase() === tab.toLowerCase());
    if (search) res = res.filter(e => e.title.toLowerCase().includes(search.toLowerCase()));
    res.sort((a, b) => {
      let av = a[sortKey], bv = b[sortKey];
      if (sortKey === 'rsvps') { av = a.attendees.length; bv = b.attendees.length; }
      if (typeof av === 'string') return sortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av);
      return sortDir === 'asc' ? av - bv : bv - av;
    });
    return res;
  }, [allEvents, tab, search, sortKey, sortDir]);

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
  };

  const SortIcon = ({ col }) => {
    if (sortKey !== col) return <ChevronUp size={12} className="text-slate-300" />;
    return sortDir === 'asc' ? <ChevronUp size={12} className="text-[#F97316]" /> : <ChevronDown size={12} className="text-[#F97316]" />;
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this event?')) { deleteEvent(id); toast.success('Event deleted'); }
  };

  const handleBulkDelete = () => {
    if (window.confirm(`Delete ${selected.length} events?`)) {
      selected.forEach(id => deleteEvent(id));
      setSelected([]);
      toast.success('Events deleted');
    }
  };

  const toggleSelect = (id) => setSelected(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-2xl font-bold text-[#0F172A]">My Events</h1>
            <p className="text-slate-500 text-sm mt-1">{allEvents.length} events total</p>
          </div>
          <Link to="/events/create"><Button variant="primary" icon={<Plus size={16} />}>Create Event</Button></Link>
        </div>

        {/* Tabs + Search */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="flex gap-1 bg-slate-100 rounded-xl p-1">
            {FILTER_TABS.map(t => (
              <button key={t} onClick={() => setTab(t)}
                className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all ${tab === t ? 'bg-white shadow text-[#0F172A]' : 'text-slate-500 hover:text-[#0F172A]'}`}>
                {t}
              </button>
            ))}
          </div>
          <div className="relative flex-1 max-w-xs">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              placeholder="Search events..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#F97316]"
            />
          </div>
          {selected.length > 0 && (
            <Button variant="danger" size="sm" onClick={handleBulkDelete} icon={<Trash2 size={14} />}>
              Delete {selected.length}
            </Button>
          )}
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-5xl mb-4">📭</div>
              <h3 className="font-bold text-[#0F172A] mb-2">No events found</h3>
              <p className="text-slate-500 text-sm mb-4">Create your first event to get started</p>
              <Link to="/events/create"><Button variant="primary" icon={<Plus size={16} />}>Create Event</Button></Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="px-4 py-3 text-left w-8">
                      <input type="checkbox" onChange={e => setSelected(e.target.checked ? filtered.map(ev => ev.id) : [])} className="accent-[#F97316]" />
                    </th>
                    {[['title','Event'],['category','Category'],['date','Date'],['rsvps','RSVPs'],['views','Views'],['status','Status']].map(([key, label]) => (
                      <th key={key} className="px-4 py-3 text-left">
                        <button onClick={() => toggleSort(key)} className="flex items-center gap-1 text-xs font-bold text-slate-500 uppercase tracking-wider hover:text-[#0F172A]">
                          {label} <SortIcon col={key} />
                        </button>
                      </th>
                    ))}
                    <th className="px-4 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filtered.map(e => {
                    const cat = categories.find(c => c.key === e.category);
                    return (
                      <tr key={e.id} className={`hover:bg-slate-50 transition-colors ${selected.includes(e.id) ? 'bg-orange-50' : ''}`}>
                        <td className="px-4 py-3">
                          <input type="checkbox" checked={selected.includes(e.id)} onChange={() => toggleSelect(e.id)} className="accent-[#F97316]" />
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{cat?.emoji}</span>
                            <span className="font-medium text-[#0F172A] truncate max-w-[160px]">{e.title}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3"><Badge variant={e.category} size="sm">{cat?.label}</Badge></td>
                        <td className="px-4 py-3 font-mono text-xs text-slate-500 whitespace-nowrap">{formatEventDate(e.date)}</td>
                        <td className="px-4 py-3 font-mono text-xs whitespace-nowrap">{e.attendees.length}{e.maxAttendees ? `/${e.maxAttendees}` : ''}</td>
                        <td className="px-4 py-3 font-mono text-xs">{e.views}</td>
                        <td className="px-4 py-3"><Badge variant={e.status} size="sm">{e.status}</Badge></td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <Link to={`/dashboard/events/${e.id}`} className="text-xs text-[#F97316] hover:underline whitespace-nowrap">Analytics</Link>
                            <Link to={`/events/${e.id}/edit`} className="text-xs text-slate-500 hover:underline">Edit</Link>
                            <button onClick={() => handleDelete(e.id)} className="text-xs text-red-400 hover:underline">Delete</button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
