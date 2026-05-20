import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Calendar, BarChart2, Zap, LogOut, MapPin, Menu } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Avatar from '../ui/Avatar';

const navItems = [
  { to: '/dashboard', icon: <LayoutDashboard size={18} />, label: 'Overview' },
  { to: '/dashboard/events', icon: <Calendar size={18} />, label: 'My Events' },
  { to: '/dashboard/promote', icon: <Zap size={18} />, label: 'Promote' },
];

export default function DashboardLayout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex bg-[#F8FAFC]">
      {/* Sidebar */}
      <div className="hidden lg:flex flex-col w-60 bg-[#0F172A] text-white flex-shrink-0">
        <div className="p-5 border-b border-slate-700">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#F97316] rounded-xl flex items-center justify-center">
              <MapPin size={15} className="text-white" />
            </div>
            <span className="font-display font-bold text-[#F97316]">LocalPulse</span>
          </Link>
        </div>
        <div className="p-4">
          <p className="text-xs text-slate-400 uppercase tracking-widest mb-3 font-semibold">Dashboard</p>
          <nav className="space-y-1">
            {navItems.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/dashboard'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${isActive ? 'bg-[#F97316] text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`
                }
              >
                {item.icon} {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="mt-auto p-4 border-t border-slate-700">
          <div className="flex items-center gap-3 mb-3">
            <Avatar name={user?.name} size="sm" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">{user?.name}</p>
              <p className="text-xs text-slate-400 truncate">{user?.email}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">
            <LogOut size={15} /> Sign Out
          </button>
        </div>
      </div>

      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-30 bg-[#0F172A] flex items-center justify-between px-4 h-14">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-7 h-7 bg-[#F97316] rounded-lg flex items-center justify-center">
            <MapPin size={13} className="text-white" />
          </div>
          <span className="font-display font-bold text-[#F97316] text-sm">LocalPulse</span>
        </Link>
        <div className="flex gap-2">
          {navItems.map(item => (
            <NavLink key={item.to} to={item.to} end={item.to === '/dashboard'}
              className={({ isActive }) => `p-2 rounded-lg transition-colors ${isActive ? 'bg-[#F97316] text-white' : 'text-slate-400'}`}>
              {item.icon}
            </NavLink>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto lg:pt-0 pt-14">
        {children}
      </div>
    </div>
  );
}
