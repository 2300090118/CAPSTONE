import { useState } from 'react';
import { Input } from '@/components/common/Input';
import Button from '@/components/common/Button';

export default function AdminSettings() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    platformName: 'WellCare',
    supportEmail: 'support@wellcare.com',
    maxAppointmentsPerDay: '20',
    consultationFeeMin: '200',
    consultationFeeMax: '2000',
  });

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 600);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink-900">Settings</h1>
        <p className="mt-1 text-sm text-ink-500">Configure platform settings.</p>
      </div>

      <div className="card p-6">
        <h3 className="font-semibold text-ink-900 mb-4">Platform Settings</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Platform Name" value={form.platformName} onChange={(e) => setForm({ ...form, platformName: e.target.value })} />
          <Input label="Support Email" type="email" value={form.supportEmail} onChange={(e) => setForm({ ...form, supportEmail: e.target.value })} />
          <Input label="Max Appointments Per Day" type="number" value={form.maxAppointmentsPerDay} onChange={(e) => setForm({ ...form, maxAppointmentsPerDay: e.target.value })} />
          <Input label="Min Consultation Fee" type="number" value={form.consultationFeeMin} onChange={(e) => setForm({ ...form, consultationFeeMin: e.target.value })} />
          <Input label="Max Consultation Fee" type="number" value={form.consultationFeeMax} onChange={(e) => setForm({ ...form, consultationFeeMax: e.target.value })} />
        </div>
        <div className="mt-6">
          <Button onClick={handleSave} loading={loading}>Save Settings</Button>
        </div>
      </div>
    </div>
  );
}
