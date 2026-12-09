import React, { useEffect, useState } from 'react';
import { supabase, isSupabaseReady } from '../lib/supabaseClient';
import { DugoutProfile, EDITION_META, BearEdition } from './DugoutBearStudio';

interface GuestbookMessage {
  id: string;
  nickname: string;
  edition: BearEdition;
  jersey_number: string;
  message: string;
  created_at: string;
}

const LOCAL_FALLBACK_KEY = 'bears_dugout_guestbook_v1';

interface DugoutGuestbookProps {
  profile: DugoutProfile;
  onGainXp: (amount: number) => void;
  onShowToast: (msg: string) => void;
}

export const DugoutGuestbook: React.FC<DugoutGuestbookProps> = ({
  profile,
  onGainXp,
  onShowToast,
}) => {
  const [messages, setMessages] = useState<GuestbookMessage[]>([]);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [dbMode, setDbMode] = useState<'live' | 'local'>('live');

  useEffect(() => {
    let active = true;
    const client = supabase;

    const loadLocal = () => {
      try {
        const raw = localStorage.getItem(LOCAL_FALLBACK_KEY);
        if (raw && active) setMessages(JSON.parse(raw));
      } catch {
        // ignore
      }
    };

    if (!client || !isSupabaseReady) {
      setDbMode('local');
      loadLocal();
      return;
    }

    const fetchInitial = async () => {
      const { data, error } = await client
        .from('dugout_guestbook')
        .select('id, nickname, edition, jersey_number, message, created_at')
        .order('created_at', { ascending: false })
        .limit(40);

      if (!active) return;
      if (error) {
        setDbMode('local');
        loadLocal();
      } else {
        setDbMode('live');
        setMessages((data || []) as GuestbookMessage[]);
      }
    };

    fetchInitial();

    const channel = client
      .channel('dugout-guestbook-realtime')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'dugout_guestbook' },
        (payload) => {
          const row = payload.new as GuestbookMessage;
          setMessages((prev) => {
            if (prev.some((m) => m.id === row.id)) return prev;
            return [row, ...prev].slice(0, 50);
          });
        }
      )
      .subscribe();

    return () => {
      active = false;
      client.removeChannel(channel);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    setBusy(true);

    const nickname = profile.nickname.trim() || '잠실먹산곰';
    const jersey = profile.jerseyNumber.trim() || '31';

    try {
      if (supabase && dbMode === 'live') {
        const { data, error } = await supabase
          .from('dugout_guestbook')
          .insert([
            {
              nickname,
              edition: profile.edition,
              jersey_number: jersey,
              message: trimmed.slice(0, 120),
            },
          ])
          .select('id, nickname, edition, jersey_number, message, created_at')
          .single();

        if (error) throw error;
        if (data) {
          setMessages((prev) => [data as GuestbookMessage, ...prev.filter((m) => m.id !== data.id)].slice(0, 50));
        }
      } else {
        const item: GuestbookMessage = {
          id: `local-${Date.now()}`,
          nickname,
          edition: profile.edition,
          jersey_number: jersey,
          message: trimmed.slice(0, 120),
          created_at: new Date().toISOString(),
        };
        setMessages((prev) => {
          const next = [item, ...prev].slice(0, 50);
          localStorage.setItem(LOCAL_FALLBACK_KEY, JSON.stringify(next));
          return next;
        });
      }

      setText('');
      onGainXp(10);
      onShowToast('💬 잠실 1루 덕아웃 방명록에 한마디를 남겼어요! (+10 XP)');
    } catch {
      onShowToast('⚠️ 방명록 저장 중 오류가 발생했어요. 잠시 후 다시 시도해 주세요.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="editorial-card rounded-3xl p-5 sm:p-7 space-y-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#E25955]">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            {dbMode === 'live' ? '🟢 실시간 전국 덕아웃 라운지' : '📝 로컬 미리보기 모드'}
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-[#202343] mt-0.5">
            💬 잠실 1루 덕아웃 실시간 방명록
          </h3>
        </div>
        <span className="rounded-full bg-[#FAF8F1] border border-[#D7D4C9] px-3 py-1 font-mono-tech text-[11px] font-extrabold text-[#202343]/70">
          {messages.length}개의 응원
        </span>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
        <div className="flex items-center gap-2 rounded-2xl bg-[#FAF8F1] border border-[#D7D4C9] px-3 py-2 shrink-0">
          <span
            className="rounded-full px-2 py-0.5 font-mono-tech text-[10px] font-black text-white"
            style={{ backgroundColor: EDITION_META[profile.edition].accent }}
          >
            NO.{profile.jerseyNumber || '31'}
          </span>
          <span className="text-xs font-extrabold text-[#202343]">
            {profile.nickname || '잠실먹산곰'}
          </span>
        </div>

        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, 120))}
          maxLength={120}
          placeholder="수빈이 응원, 비시즌 수다, 직관 다짐 한마디 남겨보세요! (최대 120자)"
          className="flex-1 rounded-2xl border border-[#D7D4C9] bg-[#FAF8F1] px-4 py-2.5 text-sm font-bold text-[#202343] focus:border-[#202343] focus:bg-white focus:outline-none"
        />

        <button
          type="submit"
          disabled={busy || !text.trim()}
          className="rounded-2xl bg-[#202343] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-[#FAF8F1] hover:bg-[#E25955] transition cursor-pointer disabled:opacity-45 whitespace-nowrap"
        >
          {busy ? '등록 중...' : '남기기 ⚾'}
        </button>
      </form>

      {messages.length === 0 ? (
        <div className="rounded-2xl bg-[#FAF8F1] border border-dashed border-[#D7D4C9] p-8 text-center text-xs font-bold text-[#202343]/55">
          아직 첫 방명록이 비어 있어요! 위에서 나만의 3D 곰돌이를 꾸민 뒤 첫 한마디를 남겨보세요 🐻
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-[380px] overflow-y-auto pr-1">
          {messages.map((m) => {
            const edMeta = EDITION_META[m.edition] || EDITION_META.home;
            return (
              <div
                key={m.id}
                className="rounded-2xl bg-[#FAF8F1] border border-[#D7D4C9] p-3.5 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span
                      className="shrink-0 rounded-full px-2 py-0.5 font-mono-tech text-[10px] font-black text-white"
                      style={{ backgroundColor: edMeta.accent }}
                    >
                      {edMeta.badge} · #{m.jersey_number}
                    </span>
                    <span className="text-xs font-black text-[#202343] truncate">
                      {m.nickname}
                    </span>
                  </div>
                  <span className="font-mono-tech text-[10px] font-semibold text-[#202343]/45 shrink-0">
                    {new Date(m.created_at).toLocaleDateString('ko-KR', {
                      month: 'numeric',
                      day: 'numeric',
                    })}
                  </span>
                </div>
                <p className="text-sm font-bold text-[#202343]/90 leading-snug break-words">
                  {m.message}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
