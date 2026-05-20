import React, { useState } from 'react';
import Navbar from '../../components/layout/Navbar';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Modal from '../../components/ui/Modal';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Bell, Lock, Eye, AlertTriangle, User } from 'lucide-react';

function Toggle({ checked, onChange }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`w-11 h-6 rounded-full transition-colors duration-200 flex-shrink-0 ${checked ? 'bg-[#F97316]' : 'bg-slate-300'}`}
    >
      <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${checked ? 'translate-x-5' : 'translate-x-0.5'}`} />
    </button>
  );
}

function SettingRow({ label, desc, checked, onChange }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
      <div>
        <p className="font-medium text-[#0F172A] text-sm">{label}</p>
        {desc && <p className="text-xs text-slate-500 mt-0.5">{desc}</p>}
      </div>
      <Toggle checked={checked} onChange={onChange} />
    </div>
  );
}

export default function SettingsPage() {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [notifs, setNotifs] = useState({ digest: true, reminders: true, nearby: false });
  const [privacy, setPrivacy] = useState({ publicProfile: true, showAttendance: true });

  const handleSaveAccount = () => {
    updateUser({ name, email });
    toast.success('Account updated!');
  };

  const handleDeleteAccount = () => {
    logout();
    navigate('/');
    toast.success('Account deleted');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />
      <div className="pt-24 pb-16 max-w-2xl mx-auto px-4">
        <h1 className="font-display text-3xl font-bold text-[#0F172A] mb-8">Settings</h1>

        {/* Account */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-4">
          <div className="flex items-center gap-2 mb-5">
            <User size={18} className="text-[#F97316]" />
            <h2 className="font-display text-xl font-bold text-[#0F172A]">Account</h2>
          </div>
          <div className="space-y-4">
            <Input label="Full Name" value={name} onChange={e => setName(e.target.value)} />
            <Input label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
            <Input label="Password" type="password" value="••••••••" placeholder="Change password" />
          </div>
          <div className="mt-5">
            <Button variant="primary" onClick={handleSaveAccount}>Save Changes</Button>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-4">
          <div className="flex items-center gap-2 mb-5">
            <Bell size={18} className="text-[#F97316]" />
            <h2 className="font-display text-xl font-bold text-[#0F172A]">Notifications</h2>
          </div>
          <SettingRow label="Weekly Digest" desc="Get the best events in your area every Thursday" checked={notifs.digest} onChange={v => setNotifs(p => ({...p, digest: v}))} />
          <SettingRow label="RSVP Reminders" desc="Reminders for events you've RSVP'd to" checked={notifs.reminders} onChange={v => setNotifs(p => ({...p, reminders: v}))} />
          <SettingRow label="New Events Near Me" desc="Get notified when events are posted in your neighborhood" checked={notifs.nearby} onChange={v => setNotifs(p => ({...p, nearby: v}))} />
        </div>

        {/* Privacy */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-4">
          <div className="flex items-center gap-2 mb-5">
            <Eye size={18} className="text-[#F97316]" />
            <h2 className="font-display text-xl font-bold text-[#0F172A]">Privacy</h2>
          </div>
          <SettingRow label="Public Profile" desc="Let other users see your profile and events" checked={privacy.publicProfile} onChange={v => setPrivacy(p => ({...p, publicProfile: v}))} />
          <SettingRow label="Show Attendance Publicly" desc="Others can see which events you've attended" checked={privacy.showAttendance} onChange={v => setPrivacy(p => ({...p, showAttendance: v}))} />
        </div>

        {/* Danger Zone */}
        <div className="bg-white rounded-2xl border-2 border-red-100 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-5">
            <AlertTriangle size={18} className="text-red-500" />
            <h2 className="font-display text-xl font-bold text-red-600">Danger Zone</h2>
          </div>
          <p className="text-sm text-slate-600 mb-4">Once you delete your account, there is no going back. All your data will be permanently removed.</p>
          <Button variant="danger" onClick={() => setShowDeleteModal(true)}>Delete My Account</Button>
        </div>
      </div>

      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Account"
        footer={
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>Cancel</Button>
            <Button variant="danger" onClick={handleDeleteAccount}>Yes, Delete My Account</Button>
          </div>
        }
      >
        <p className="text-slate-600">Are you sure you want to permanently delete your account? This action cannot be undone.</p>
      </Modal>
    </div>
  );
}
