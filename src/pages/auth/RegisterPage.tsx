import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HeartPulse, Mail, Lock, User } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '@/context/AuthContext';
import { Input } from '@/components/common/Input';
import Button from '@/components/common/Button';

const schema = z.object({
  name: z.string().min(2, 'Enter your full name'),
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, { message: 'Passwords do not match', path: ['confirmPassword'] });

type FormData = z.infer<typeof schema>;

export default function RegisterPage() {
  const { register: registerAccount } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [confirmationRequired, setConfirmationRequired] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setAuthError('');
    try {
      const result = await registerAccount(data);
      if (result.confirmationRequired) setConfirmationRequired(true);
      else navigate('/onboarding');
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : 'Unable to create your account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-ink-50 px-4 py-12">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="p-2 rounded-xl bg-accent-600 text-white"><HeartPulse className="h-6 w-6" /></div>
            <span className="text-2xl font-bold text-ink-900">WellCare</span>
          </Link>
        </div>
        <div className="card p-8">
          <h1 className="text-xl font-bold text-ink-900">Create your account</h1>
          <p className="mt-1 text-sm text-ink-500">Start your wellness journey with WellCare.</p>
          {confirmationRequired && <div className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-700" role="status">Account created. Please check your email to verify your account before signing in.</div>}
          {authError && <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">{authError}</p>}
          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
            <Input label="Full Name" placeholder="Alex Morgan" icon={<User className="h-4 w-4" />} error={errors.name?.message} {...register('name')} />
            <Input label="Email" type="email" placeholder="you@example.com" icon={<Mail className="h-4 w-4" />} error={errors.email?.message} {...register('email')} />
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="Password" type="password" placeholder="••••••••" icon={<Lock className="h-4 w-4" />} error={errors.password?.message} {...register('password')} />
              <Input label="Confirm Password" type="password" placeholder="••••••••" icon={<Lock className="h-4 w-4" />} error={errors.confirmPassword?.message} {...register('confirmPassword')} />
            </div>
            <Button type="submit" className="w-full" loading={loading}>Create Account</Button>
          </form>
          <p className="mt-6 text-center text-sm text-ink-500">
            Already have an account? <Link to="/login" className="text-accent-600 hover:text-accent-700 font-medium">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
