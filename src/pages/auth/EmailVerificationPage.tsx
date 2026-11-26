import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle, HeartPulse, Mail } from 'lucide-react';
import { Input } from '@/components/common/Input';
import Button from '@/components/common/Button';
import { useAuth } from '@/context/AuthContext';

export default function EmailVerificationPage() {
  const navigate = useNavigate();
  const { session, isLoading, resendVerification } = useAuth();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isLoading && session) {
      navigate('/onboarding', { replace: true });
    }
  }, [isLoading, navigate, session]);

  const resend = async () => {
    if (!email) {
      setError('Enter the email address used to create your account.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await resendVerification(email);
      setSent(true);
    } catch (resendError) {
      setError(resendError instanceof Error ? resendError.message : 'Unable to resend the verification email.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-ink-50 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8"><Link to="/" className="inline-flex items-center gap-2"><div className="p-2 rounded-xl bg-accent-600 text-white"><HeartPulse className="h-6 w-6" /></div><span className="text-2xl font-bold text-ink-900">WellCare</span></Link></div>
        <div className="card p-8 text-center">
          {session ? <><CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-3" /><h1 className="text-xl font-bold text-ink-900">Email verified</h1><p className="mt-2 text-sm text-ink-500">Your account is ready. Redirecting you to WellCare...</p></> : <><Mail className="h-12 w-12 text-accent-600 mx-auto mb-3" /><h1 className="text-xl font-bold text-ink-900">Check your email</h1><p className="mt-2 text-sm text-ink-500">Use the verification link from Supabase to verify your WellCare account. This page does not use a separate code.</p><div className="mt-6 text-left space-y-3"><Input label="Email address" type="email" value={email} onChange={(event) => setEmail(event.target.value)} error={error} /><Button type="button" className="w-full" onClick={resend} loading={loading}>{sent ? 'Verification email sent' : 'Resend verification email'}</Button></div><Link to="/login" className="mt-6 inline-block text-sm text-accent-700">Back to sign in</Link></>}
        </div>
      </div>
    </div>
  );
}
