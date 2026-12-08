// Realtime nationwide prayer counter client (Supabase JS + local fallback)
import { supabase, isSupabaseReady } from './supabaseClient';

const LOCAL_KEY = 'bears_os_my_pray_v2';

export const isRealtimeConfigured = isSupabaseReady;

export function readLocalPrayCount(): number {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    const parsed = raw ? Number(raw) : 0;
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

export function writeLocalPrayCount(val: number): void {
  try {
    localStorage.setItem(LOCAL_KEY, String(val));
  } catch {
    // Ignore storage quota errors
  }
}

export async function fetchGlobalPrayCount(): Promise<number> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('bears_counters')
        .select('count')
        .eq('id', 'subin_pray')
        .single();
      if (!error && data && typeof data.count === 'number') {
        return data.count;
      }
    } catch {
      // Fallback
    }
  }
  return readLocalPrayCount();
}

export async function incrementGlobalPrayCount(delta = 1): Promise<number | null> {
  if (supabase) {
    try {
      const { data, error } = await supabase.rpc('increment_bears_counter', {
        counter_id: 'subin_pray',
        step: delta,
      });
      if (!error && typeof data === 'number') {
        return data;
      }
    } catch {
      return null;
    }
  }
  return null;
}
