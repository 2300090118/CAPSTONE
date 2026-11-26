import { supabase } from '@/lib/supabase';

export interface SupabaseProfile {
  id: string;
  full_name: string | null;
  phone: string | null;
  preferred_language: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface ProfileInput {
  full_name: string;
  phone: string;
  preferred_language: string;
}

export async function getCurrentProfile(userId: string): Promise<SupabaseProfile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, full_name, phone, preferred_language, created_at, updated_at')
    .eq('id', userId)
    .maybeSingle();

  if (error) throw new Error('We could not load your patient profile. Please try again.');
  return data as SupabaseProfile | null;
}

export async function saveCurrentProfile(userId: string, input: ProfileInput): Promise<SupabaseProfile> {
  const { data, error } = await supabase
    .from('profiles')
    .upsert({
      id: userId,
      full_name: input.full_name,
      phone: input.phone,
      preferred_language: input.preferred_language,
    }, { onConflict: 'id' })
    .select('id, full_name, phone, preferred_language, created_at, updated_at')
    .single();

  if (error) throw new Error('We could not save your patient profile. Please try again.');
  return data as SupabaseProfile;
}
