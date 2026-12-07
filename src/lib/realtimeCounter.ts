// Realtime nationwide prayer counter client (Supabase REST + graceful local fallback)

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
const BASE_COUNT = 31982;
const LOCAL_KEY = 'bears_os_pray';

export const isRealtimeConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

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
      // Fallback to local storage
    }
  }

  const saved = localStorage.getItem(LOCAL_KEY);
  return saved ? Math.max(BASE_COUNT, Number(saved)) : BASE_COUNT;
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
