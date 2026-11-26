import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HeartPulse, Lock, CheckCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/common/Input';
import Button from '@/components/common/Button';
import { useAuth } from '@/context/AuthContext';

const schema = z.object({
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, { message: 'Passwords do not match', path: ['confirmPassword'] });
type FormData = z.infer<typeof schema>;

export default function ResetPasswordPage() {
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { updatePassword } = useAuth();
  const [authError, setAuthError] = useState('');
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setAuthError('');
    try {
      await updatePassword(data.password);
      setDone(true);
      setTimeout(() => navigate('/login'), 1500);
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : 'Unable to update your password. Please try again.');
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
          {done ? (
            <div className="text-center py-4">
              <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-3" />
              <h1 className="text-xl font-bold text-ink-900">Password reset!</h1>
              <p className="mt-2 text-sm text-ink-500">Your password has been reset. Redirecting to login...</p>
            </div>
          ) : (
            <>
              <h1 className="text-xl font-bold text-ink-900">Reset your password</h1>
              <p className="mt-1 text-sm text-ink-500">Enter your new password below.</p>
              {authError && <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">{authError}</p>}
              <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
                <Input label="New Password" type="password" placeholder="••••••••" icon={<Lock className="h-4 w-4" />} error={errors.password?.message} {...register('password')} />
                <Input label="Confirm Password" type="password" placeholder="••••••••" icon={<Lock className="h-4 w-4" />} error={errors.confirmPassword?.message} {...register('confirmPassword')} />
                <Button type="submit" className="w-full" loading={loading}>Reset Password</Button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
