import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Session, User as SupabaseUser } from '@supabase/supabase-js';
import type { Role, User } from '@/types';
import { supabase } from '@/lib/supabase';

interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (input: RegisterInput) => Promise<{ confirmationRequired: boolean }>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updatePassword: (password: string) => Promise<void>;
  resendVerification: (email: string) => Promise<void>;
  updateUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function stableNumericId(value: string): number {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) | 0;
  }
  return Math.abs(hash) || 1;
}

function getRole(value: unknown): Role {
  const roles: Role[] = ['USER', 'DOCTOR', 'PHYSIOTHERAPIST', 'NUTRITIONIST', 'GYM_TRAINER', 'ADMIN'];
  return typeof value === 'string' && roles.includes(value as Role) ? value as Role : 'USER';
}

function toAppUser(authUser: SupabaseUser): User {
  const metadata = authUser.user_metadata || {};
  return {
    id: stableNumericId(authUser.id),
    name: metadata.full_name || metadata.name || authUser.email?.split('@')[0] || 'WellCare User',
    email: authUser.email || '',
    phone: metadata.phone,
    role: getRole(metadata.role),
    avatarUrl: metadata.avatar_url,
    dateOfBirth: metadata.date_of_birth,
    gender: metadata.gender,
    createdAt: authUser.created_at,
    active: true,
  };
}

function friendlyAuthError(message: string): Error {
  const lowerMessage = message.toLowerCase();
  if (lowerMessage.includes('invalid login credentials')) return new Error('Email or password is incorrect.');
  if (lowerMessage.includes('email not confirmed')) return new Error('Please verify your email before signing in.');
  if (lowerMessage.includes('password') && (lowerMessage.includes('weak') || lowerMessage.includes('should be'))) return new Error('Password must be at least 6 characters.');
  if (lowerMessage.includes('already registered') || lowerMessage.includes('user already exists')) return new Error('An account with this email already exists.');
  if (lowerMessage.includes('rate limit')) return new Error('Too many attempts. Please wait and try again.');
  return new Error('We could not complete that request. Please check your connection and try again.');
}

function throwAuthError(error: { message: string } | null): void {
  if (error) throw friendlyAuthError(error.message);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    void supabase.auth.getSession().then(({ data, error }) => {
      if (!mounted) return;
      if (error) {
        setIsLoading(false);
        return;
      }
      setSession(data.session);
      setUser(data.session?.user ? toAppUser(data.session.user) : null);
      setIsLoading(false);
    });

    const { data: subscription } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!mounted) return;
      setSession(nextSession);
      setUser(nextSession?.user ? toAppUser(nextSession.user) : null);
      setIsLoading(false);
    });

    return () => {
      mounted = false;
      subscription.subscription.unsubscribe();
    };
  }, []);

  const login = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    throwAuthError(error);
    if (data.session) {
      setSession(data.session);
      setUser(toAppUser(data.user));
    }
  };

  const register = async (input: RegisterInput) => {
    const { data, error } = await supabase.auth.signUp({
      email: input.email,
      password: input.password,
      options: { emailRedirectTo: `${window.location.origin}/verify-email`, data: { full_name: input.name } },
    });
    throwAuthError(error);
    if (data.session && data.user) {
      setSession(data.session);
      setUser(toAppUser(data.user));
    }
    return { confirmationRequired: !data.session };
  };

  const logout = async () => {
    const { error } = await supabase.auth.signOut();
    throwAuthError(error);
    setSession(null);
    setUser(null);
  };

  const resetPassword = async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    throwAuthError(error);
  };

  const updatePassword = async (password: string) => {
    const { data, error } = await supabase.auth.updateUser({ password });
    throwAuthError(error);
    if (data.user) setUser(toAppUser(data.user));
  };

  const resendVerification = async (email: string) => {
    const { error } = await supabase.auth.resend({ type: 'signup', email });
    throwAuthError(error);
  };

  const updateUser = (updatedUser: User) => {
    setUser(updatedUser);
    void supabase.auth.updateUser({
      data: {
        full_name: updatedUser.name,
        phone: updatedUser.phone,
        date_of_birth: updatedUser.dateOfBirth,
        gender: updatedUser.gender,
      },
    });
  };

  return <AuthContext.Provider value={{ user, session, token: session?.access_token || null, isLoading, isAuthenticated: !!session, login, register, logout, resetPassword, updatePassword, resendVerification, updateUser }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
