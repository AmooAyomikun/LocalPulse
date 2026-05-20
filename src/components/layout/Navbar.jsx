import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, MapPin, LayoutDashboard, LogOut, User, ChevronDown } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Avatar from '../ui/Avatar';
import Button from '../ui/Button';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/for-organizers', label: 'For Organizers' },
  { to: '/blog', label: 'Blog' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate('/');
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${scrolled ? 'bg-white shadow-md' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#F97316] rounded-xl flex items-center justify-center">
                <MapPin size={16} className="text-white" />
              </div>
              <span className="font-display text-xl font-bold text-[#F97316]">LocalPulse</span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map(link => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors duration-150 ${isActive ? 'text-[#F97316]' : scrolled ? 'text-slate-700 hover:text-[#F97316]' : 'text-slate-700 hover:text-[#F97316]'}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            {/* Desktop Auth */}
            <div className="hidden md:flex items-center gap-3">
              {isAuthenticated ? (
                <>
                  {user?.role === 'organizer' && (
                    <Link to="/dashboard">
                      <Button variant="ghost" size="sm" icon={<LayoutDashboard size={15} />}>
                        Dashboard
                      </Button>
                    </Link>
                  )}
                  <Link to="/explore">
                    <Button variant="secondary" size="sm">Explore</Button>
                  </Link>
                  <div className="relative">
                    <button
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                      className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                    >
                      <Avatar name={user?.name || ''} size="sm" />
                      <ChevronDown size={14} className="text-slate-500" />
                    </button>
                    {dropdownOpen && (
                      <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 py-1 z-50">
                        <div className="px-3 py-2 border-b border-slate-100">
                          <p className="text-sm font-semibold text-[#0F172A]">{user?.name}</p>
                          <p className="text-xs text-slate-500">{user?.email}</p>
                        </div>
                        <Link to="/profile" onClick={() => setDropdownOpen(false)} className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">
                          <User size={14} /> Profile
                        </Link>
                        <button onClick={handleLogout} className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-50">
                          <LogOut size={14} /> Sign Out
                        </button>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <Link to="/login"><Button variant="ghost" size="sm">Log In</Button></Link>
                  <Link to="/signup"><Button variant="primary" size="sm">Get Started</Button></Link>
                </>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-xl hover:bg-slate-100 transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-30 bg-white pt-16 flex flex-col md:hidden">
          <div className="px-6 py-4 flex flex-col gap-2">
            {navLinks.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `py-3 text-base font-medium border-b border-slate-100 ${isActive ? 'text-[#F97316]' : 'text-slate-700'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
            {isAuthenticated ? (
              <div className="mt-4 flex flex-col gap-3">
                <div className="flex items-center gap-3 py-2">
                  <Avatar name={user?.name} size="md" />
                  <div>
                    <p className="font-semibold text-[#0F172A]">{user?.name}</p>
                    <p className="text-xs text-slate-500">{user?.city}</p>
                  </div>
                </div>
                <Link to="/explore" onClick={() => setMenuOpen(false)}><Button variant="primary" fullWidth>Explore Events</Button></Link>
                {user?.role === 'organizer' && (
                  <Link to="/dashboard" onClick={() => setMenuOpen(false)}><Button variant="secondary" fullWidth icon={<LayoutDashboard size={16} />}>Dashboard</Button></Link>
                )}
                <Link to="/profile" onClick={() => setMenuOpen(false)}><Button variant="ghost" fullWidth>Profile</Button></Link>
                <Button variant="ghost" fullWidth onClick={handleLogout} className="text-red-500">Sign Out</Button>
              </div>
            ) : (
              <div className="mt-4 flex flex-col gap-3">
                <Link to="/login" onClick={() => setMenuOpen(false)}><Button variant="secondary" fullWidth>Log In</Button></Link>
                <Link to="/signup" onClick={() => setMenuOpen(false)}><Button variant="primary" fullWidth>Get Started Free</Button></Link>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
