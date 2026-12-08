import { createClient, SupabaseClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseReady = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

export const supabase: SupabaseClient | null = isSupabaseReady
  ? createClient(SUPABASE_URL!, SUPABASE_ANON_KEY!)
  : null;

export interface FanSubmissionRow {
  id: string;
  category: string;
  nickname: string;
  title: string;
  detail: string;
  created_at: string;
}

export function subscribeOnlineCount(onChange: (count: number) => void): () => void {
  if (!supabase) return () => {};

  const sessionId = `fan_${Math.random().toString(36).slice(2, 10)}`;
  const channel = supabase.channel('jamsil-1f-online', {
    config: { presence: { key: sessionId } },
  });

  const updateCount = () => {
    const state = channel.presenceState();
    const total = Object.keys(state).length;
    onChange(Math.max(1, total));
  };

  channel
    .on('presence', { event: 'sync' }, updateCount)
    .on('presence', { event: 'join' }, updateCount)
    .on('presence', { event: 'leave' }, updateCount)
    .subscribe(async (status) => {
      if (status === 'SUBSCRIBED') {
        await channel.track({ online_at: new Date().toISOString() });
      }
    });

  return () => {
    supabase.removeChannel(channel);
  };
}

export async function submitFanTip(payload: {
  category: string;
  nickname: string;
  title: string;
  detail: string;
}): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase.from('fan_submissions').insert([
    {
      category: payload.category,
      nickname: payload.nickname,
      title: payload.title,
      detail: payload.detail,
      status: 'pending',
    },
  ]);
  return !error;
}

export async function fetchApprovedFanTips(): Promise<FanSubmissionRow[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('fan_submissions')
    .select('id, category, nickname, title, detail, created_at')
    .eq('status', 'approved')
    .order('created_at', { ascending: false })
    .limit(12);
  if (error || !data) return [];
  return data as FanSubmissionRow[];
}
