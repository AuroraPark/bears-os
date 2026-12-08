// Realtime nationwide prayer counter client (Supabase REST + honest local persistence)

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
const LOCAL_KEY = 'bears_os_my_pray_v2';

export const isRealtimeConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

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
  if (isRealtimeConfigured && SUPABASE_URL && SUPABASE_ANON_KEY) {
    try {
      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/bears_counters?id=eq.subin_pray&select=count`,
        {
          headers: {
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          },
        }
      );
      if (res.ok) {
        const rows = (await res.json()) as { count: number }[];
        if (rows[0]?.count !== undefined) {
          return rows[0].count;
        }
      }
    } catch {
      // Fallback to local
    }
  }
  return readLocalPrayCount();
}

export async function incrementGlobalPrayCount(delta = 1): Promise<number | null> {
  if (isRealtimeConfigured && SUPABASE_URL && SUPABASE_ANON_KEY) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/increment_bears_counter`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({ counter_id: 'subin_pray', step: delta }),
      });
      if (res.ok) {
        const nextCount = (await res.json()) as number;
        return nextCount;
      }
    } catch {
      return null;
    }
  }
  return null;
}
