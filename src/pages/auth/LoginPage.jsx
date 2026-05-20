import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, MapPin, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login, loginAsOrganizer } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/explore';

  const validate = (field, value) => {
    if (field === 'email' && !value.includes('@')) return 'Enter a valid email';
    if (field === 'password' && value.length < 6) return 'Password must be at least 6 characters';
    return '';
  };

  const handleBlur = (e) => {
    const err = validate(e.target.name, e.target.value);
    setErrors(prev => ({ ...prev, [e.target.name]: err }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const emailErr = validate('email', form.email);
    const pwErr = validate('password', form.password);
    if (emailErr || pwErr) { setErrors({ email: emailErr, password: pwErr }); return; }
    setLoading(true);
    try {
      login(form.email, form.password);
      toast.success('Welcome back!');
      navigate(from, { replace: true });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = (asOrganizer = false) => {
    if (asOrganizer) {
      loginAsOrganizer();
      toast.success('Logged in as organizer demo!');
      navigate('/dashboard');
    } else {
      login('amaka@example.com', 'password');
      toast.success('Welcome back, Amaka!');
      navigate(from, { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF7ED] via-white to-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-[#F97316] rounded-2xl flex items-center justify-center">
              <MapPin size={20} className="text-white" />
            </div>
            <span className="font-display text-2xl font-bold text-[#F97316]">LocalPulse</span>
          </Link>
          <h1 className="font-display text-3xl font-bold text-[#0F172A]">Welcome back</h1>
          <p className="text-slate-500 mt-2">Sign in to find events near you</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Email address"
              name="email"
              type="email"
              placeholder="you@example.com"
              icon={<Mail size={16} />}
              value={form.email}
              onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
              onBlur={handleBlur}
              error={errors.email}
              autoComplete="email"
            />
            <Input
              label="Password"
              name="password"
              type={showPw ? 'text' : 'password'}
              placeholder="Your password"
              icon={<Lock size={16} />}
              iconRight={
                <button type="button" onClick={() => setShowPw(!showPw)} className="cursor-pointer">
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              }
              value={form.password}
              onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
              onBlur={handleBlur}
              error={errors.password}
              autoComplete="current-password"
            />
            <div className="flex justify-end">
              <a href="#" className="text-sm text-[#F97316] hover:underline">Forgot password?</a>
            </div>
            <Button type="submit" variant="primary" fullWidth size="lg" loading={loading}>
              Sign In
            </Button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="flex-1 h-px bg-slate-200" />
            <span className="text-xs text-slate-400 font-medium">OR TRY A DEMO</span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button variant="secondary" size="sm" onClick={() => handleDemoLogin(false)}>
              Demo User
            </Button>
            <Button variant="secondary" size="sm" onClick={() => handleDemoLogin(true)}>
              Demo Organizer
            </Button>
          </div>

          <p className="text-center text-sm text-slate-500 mt-6">
            Don&apos;t have an account?{' '}
            <Link to="/signup" className="text-[#F97316] font-semibold hover:underline">Sign up free</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
