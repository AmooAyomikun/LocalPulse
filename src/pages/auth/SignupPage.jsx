import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, MapPin, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import toast from 'react-hot-toast';
import { categories } from '../../utils/categories';

export default function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', city: '', interests: [] });
  const [errors, setErrors] = useState({});
  const [showPw, setShowPw] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const validate = (field, value) => {
    if (field === 'name' && value.trim().length < 2) return 'Full name required';
    if (field === 'email' && !value.includes('@')) return 'Enter a valid email';
    if (field === 'password' && value.length < 6) return 'Password must be at least 6 characters';
    return '';
  };

  const handleBlur = (e) => {
    const err = validate(e.target.name, e.target.value);
    setErrors(prev => ({ ...prev, [e.target.name]: err }));
  };

  const toggleInterest = (key) => {
    setForm(prev => ({
      ...prev,
      interests: prev.interests.includes(key)
        ? prev.interests.filter(k => k !== key)
        : [...prev.interests, key],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = {
      name: validate('name', form.name),
      email: validate('email', form.email),
      password: validate('password', form.password),
    };
    if (Object.values(errs).some(Boolean)) { setErrors(errs); return; }
    if (!agreed) { toast.error('Please accept the terms'); return; }
    setLoading(true);
    try {
      signup(form);
      toast.success('Welcome to LocalPulse! 🎉');
      navigate('/explore');
    } catch (err) {
      toast.error('Signup failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF7ED] via-white to-slate-50 flex items-center justify-center p-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-[#F97316] rounded-2xl flex items-center justify-center">
              <MapPin size={20} className="text-white" />
            </div>
            <span className="font-display text-2xl font-bold text-[#F97316]">LocalPulse</span>
          </Link>
          <h1 className="font-display text-3xl font-bold text-[#0F172A]">Create your account</h1>
          <p className="text-slate-500 mt-2">Find events in your neighborhood</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Full Name" name="name" placeholder="Amaka Obi" icon={<User size={16} />}
              value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
              onBlur={handleBlur} error={errors.name} />
            <Input label="Email" name="email" type="email" placeholder="you@example.com" icon={<Mail size={16} />}
              value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
              onBlur={handleBlur} error={errors.email} />
            <Input label="Password" name="password" type={showPw ? 'text' : 'password'} placeholder="Min. 6 characters" icon={<Lock size={16} />}
              iconRight={<button type="button" onClick={() => setShowPw(!showPw)}>{showPw ? <EyeOff size={16} /> : <Eye size={16} />}</button>}
              value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
              onBlur={handleBlur} error={errors.password} />
            <Input label="City" name="city" placeholder="Lagos, Accra, Nairobi..." icon={<MapPin size={16} />}
              value={form.city} onChange={e => setForm(p => ({ ...p, city: e.target.value }))} />

            <div>
              <label className="block text-sm font-semibold text-[#0F172A] mb-2">
                Your Interests <span className="text-slate-400 font-normal">(optional)</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {categories.map(cat => (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => toggleInterest(cat.key)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-150 border ${
                      form.interests.includes(cat.key)
                        ? 'bg-[#F97316] text-white border-[#F97316]'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-[#F97316]'
                    }`}
                  >
                    {cat.emoji} {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)}
                className="mt-1 w-4 h-4 accent-[#F97316]" />
              <span className="text-sm text-slate-600">
                I agree to the{' '}
                <a href="#" className="text-[#F97316] hover:underline">Terms of Service</a>
                {' '}and{' '}
                <a href="#" className="text-[#F97316] hover:underline">Privacy Policy</a>
              </span>
            </label>

            <Button type="submit" variant="primary" fullWidth size="lg" loading={loading}>
              Create Account
            </Button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-[#F97316] font-semibold hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
