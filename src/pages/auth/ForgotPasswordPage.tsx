import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HeartPulse, Mail, ArrowLeft, CheckCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/common/Input';
import Button from '@/components/common/Button';
import { useAuth } from '@/context/AuthContext';

const schema = z.object({ email: z.string().email('Enter a valid email') });
type FormData = z.infer<typeof schema>;

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const { resetPassword } = useAuth();
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setAuthError('');
    try {
      await resetPassword(data.email);
      setSent(true);
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : 'Unable to send reset instructions. Please try again.');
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
          {sent ? (
            <div className="text-center py-4">
              <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-3" />
              <h1 className="text-xl font-bold text-ink-900">Check your email</h1>
              <p className="mt-2 text-sm text-ink-500">We've sent a password reset link to your email address.</p>
              <Link to="/login" className="btn-secondary mt-6 inline-flex"><ArrowLeft className="h-4 w-4" /> Back to Login</Link>
            </div>
          ) : (
            <>
              <h1 className="text-xl font-bold text-ink-900">Forgot password?</h1>
              <p className="mt-1 text-sm text-ink-500">Enter your email and we'll send you a reset link.</p>
              {authError && <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">{authError}</p>}
              <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
                <Input label="Email" type="email" placeholder="you@example.com" icon={<Mail className="h-4 w-4" />} error={errors.email?.message} {...register('email')} />
                <Button type="submit" className="w-full" loading={loading}>Send Reset Link</Button>
              </form>
              <Link to="/login" className="mt-6 inline-flex items-center gap-2 text-sm text-ink-500 hover:text-accent-600">
                <ArrowLeft className="h-4 w-4" /> Back to Login
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
