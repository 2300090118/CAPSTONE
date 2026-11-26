import { useState } from 'react';
import { Input } from '@/components/common/Input';
import Button from '@/components/common/Button';

export default function UserSettings() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    email: 'alex.morgan@example.com',
    phone: '+91 98765 43210',
    notifications: { email: true, sms: false, push: true },
    privacy: { profileVisible: true, shareProgress: false },
  });

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 600);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink-900">Settings</h1>
        <p className="mt-1 text-sm text-ink-500">Manage your account and privacy settings.</p>
      </div>

      <div className="card p-6">
        <h3 className="font-semibold text-ink-900 mb-4">Contact Information</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Input label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </div>
      </div>

      <div className="card p-6">
        <h3 className="font-semibold text-ink-900 mb-4">Notification Preferences</h3>
        <div className="space-y-3">
          {[
            { key: 'email', label: 'Email Notifications' },
            { key: 'sms', label: 'SMS Notifications' },
            { key: 'push', label: 'Push Notifications' },
          ].map((item) => (
            <label key={item.key} className="flex items-center justify-between p-3 rounded-xl bg-ink-50 cursor-pointer">
              <span className="text-sm text-ink-700">{item.label}</span>
              <input
                type="checkbox"
                checked={(form.notifications as any)[item.key]}
                onChange={(e) => setForm({ ...form, notifications: { ...form.notifications, [item.key]: e.target.checked } })}
                className="rounded border-ink-300 text-accent-600 focus:ring-accent-500"
              />
            </label>
          ))}
        </div>
      </div>

      <div className="card p-6">
        <h3 className="font-semibold text-ink-900 mb-4">Privacy Settings</h3>
        <div className="space-y-3">
          {[
            { key: 'profileVisible', label: 'Make profile visible to specialists' },
            { key: 'shareProgress', label: 'Share progress data with specialists' },
          ].map((item) => (
            <label key={item.key} className="flex items-center justify-between p-3 rounded-xl bg-ink-50 cursor-pointer">
              <span className="text-sm text-ink-700">{item.label}</span>
              <input
                type="checkbox"
                checked={(form.privacy as any)[item.key]}
                onChange={(e) => setForm({ ...form, privacy: { ...form.privacy, [item.key]: e.target.checked } })}
                className="rounded border-ink-300 text-accent-600 focus:ring-accent-500"
              />
            </label>
          ))}
        </div>
      </div>

      <Button onClick={handleSave} loading={loading}>Save Settings</Button>
    </div>
  );
}
