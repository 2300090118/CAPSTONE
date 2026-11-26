import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HeartPulse, Mail, Lock } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '@/context/AuthContext';
import { Input } from '@/components/common/Input';
import Button from '@/components/common/Button';

const schema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});
type FormData = z.infer<typeof schema>;

export default function LoginPage() {
  const { login, resendVerification } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [verificationEmail, setVerificationEmail] = useState('');
  const [verificationSent, setVerificationSent] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setAuthError('');
    setVerificationEmail('');
    setVerificationSent(false);
    try {
      await login(data.email, data.password);
      navigate('/dashboard');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to sign in. Please try again.';
      setAuthError(message);
      if (message.includes('verify your email')) setVerificationEmail(data.email);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-ink-50 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="p-2 rounded-xl bg-accent-600 text-white"><HeartPulse className="h-6 w-6" /></div>
            <span className="text-2xl font-bold text-ink-900">WellCare</span>
          </Link>
        </div>
        <div className="card p-8">
          <h1 className="text-xl font-bold text-ink-900">Welcome back</h1>
          <p className="mt-1 text-sm text-ink-500">Sign in to your WellCare account.</p>
          {authError && <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">{authError}</p>}
          {verificationEmail && <div className="mt-3 text-sm"><button type="button" className="text-accent-700 underline" onClick={async () => { await resendVerification(verificationEmail); setVerificationSent(true); }}>{verificationSent ? 'Verification email sent.' : 'Resend verification email'}</button></div>}
          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
            <Input label="Email" type="email" placeholder="you@example.com" icon={<Mail className="h-4 w-4" />} error={errors.email?.message} {...register('email')} />
            <Input label="Password" type="password" placeholder="••••••••" icon={<Lock className="h-4 w-4" />} error={errors.password?.message} {...register('password')} />
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-ink-600">
                <input type="checkbox" className="rounded border-ink-300 text-accent-600 focus:ring-accent-500" />
                Remember me
              </label>
              <Link to="/forgot-password" className="text-accent-600 hover:text-accent-700 font-medium">Forgot password?</Link>
            </div>
            <Button type="submit" className="w-full" loading={loading}>Sign In</Button>
          </form>
          <p className="mt-6 text-center text-sm text-ink-500">
            Don't have an account? <Link to="/register" className="text-accent-600 hover:text-accent-700 font-medium">Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
