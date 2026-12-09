import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { HeroSection } from './components/HeroSection';
import { PlayerLabSection } from './components/PlayerLabSection';
import { LoreTimeline } from './components/LoreTimeline';
import { RulesAndMeoksan } from './components/RulesAndMeoksan';
import { FanTestSection } from './components/FanTestSection';
import { Home, BookOpen, Utensils, Sparkles, Volume2, VolumeX, Users, Smile } from 'lucide-react';
import {
  fetchGlobalPrayCount,
  incrementGlobalPrayCount,
  isRealtimeConfigured,
  readLocalPrayCount,
  writeLocalPrayCount,
} from './lib/realtimeCounter';
import {
  subscribeOnlineCount,
  isSupabaseReady,
  supabase,
  loginWithKakaoOnHub,
  logoutFromHub,
} from './lib/supabaseClient';
import { playPraySound, playChantClapSound } from './utils/soundFx';

const DugoutSection = lazy(() =>
  import('./components/DugoutSection').then((m) => ({ default: m.DugoutSection }))
);

type TabId = 'home' | 'dugout' | 'players' | 'lore' | 'rules' | 'test';

interface FanLevel {
  lv: number;
  title: string;
  minXp: number;
}

const FAN_LEVELS: FanLevel[] = [
  { lv: 1, title: '뉴비 두린이', minXp: 0 },
  { lv: 2, title: '잠실 1루 단골', minXp: 60 },
  { lv: 3, title: '먹산 특공대', minXp: 150 },
  { lv: 4, title: '허슬두 광신도', minXp: 280 },
  { lv: 5, title: '1982 고인물 화석', minXp: 450 },
];

function getLevelInfo(xp: number) {
  let current = FAN_LEVELS[0];
  let next: FanLevel | null = FAN_LEVELS[1];
  for (let i = 0; i < FAN_LEVELS.length; i++) {
    if (xp >= FAN_LEVELS[i].minXp) {
      current = FAN_LEVELS[i];
      next = FAN_LEVELS[i + 1] ?? null;
    }
  }
  const pct = next
    ? Math.min(100, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100))
    : 100;
  return { current, next, pct };
}

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>(() => {
    const p = new URLSearchParams(window.location.search).get('tab');
    if (p === 'dugout' || p === 'players' || p === 'lore' || p === 'rules' || p === 'test') {
      return p;
    }
    return 'home';
  });
  const [authUserId, setAuthUserId] = useState<string | null>(null);
  const [authDisplayName, setAuthDisplayName] = useState<string | null>(null);
  const [xp, setXp] = useState<number>(() => {
    const saved = localStorage.getItem('bears_os_xp');
    return saved ? Number(saved) : 10;
  });
  const [prayCount, setPrayCount] = useState<number>(() => readLocalPrayCount());
  const [completedLore, setCompletedLore] = useState<string[]>(() => {
    const saved = localStorage.getItem('bears_os_lore');
    return saved ? JSON.parse(saved) : [];
  });
  const [eatenIds, setEatenIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('bears_os_eaten');
    return saved ? JSON.parse(saved) : ['kkaetnip'];
  });
  const [readRules, setReadRules] = useState<string[]>([]);
  const [soundOn, setSoundOn] = useState<boolean>(true);
  const [onlineCount, setOnlineCount] = useState<number>(1);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseReady) return;
    return subscribeOnlineCount((count) => setOnlineCount(count));
  }, []);

  // Track Supabase Kakao Auth session for Dugout access
  useEffect(() => {
    const client = supabase;
    if (!client) return;
    let active = true;

    const applySession = (user: { id: string; user_metadata?: Record<string, unknown> } | null) => {
      if (!active) return;
      if (user) {
        setAuthUserId(user.id);
        const meta = user.user_metadata || {};
        const name = String(meta.name || meta.nickname || meta.preferred_username || '').trim();
        setAuthDisplayName(name || null);
      } else {
        setAuthUserId(null);
        setAuthDisplayName(null);
      }
    };

    client.auth.getSession().then(({ data: { session } }) => {
      applySession(session?.user ?? null);
    });

    const { data: sub } = client.auth.onAuthStateChange((_event, session) => {
      applySession(session?.user ?? null);
    });

    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    let mounted = true;
    const sync = async () => {
      const globalCount = await fetchGlobalPrayCount();
      if (mounted) {
        setPrayCount((prev) => Math.max(prev, globalCount));
      }
    };
    sync();
    if (!isRealtimeConfigured) return () => { mounted = false; };
    const timer = setInterval(sync, 5000);
    return () => {
      mounted = false;
      clearInterval(timer);
    };
  }, []);

  useEffect(() => { localStorage.setItem('bears_os_xp', String(xp)); }, [xp]);
  useEffect(() => {
    if (!isRealtimeConfigured) {
      writeLocalPrayCount(prayCount);
    }
  }, [prayCount]);
  useEffect(() => { localStorage.setItem('bears_os_lore', JSON.stringify(completedLore)); }, [completedLore]);
  useEffect(() => { localStorage.setItem('bears_os_eaten', JSON.stringify(eatenIds)); }, [eatenIds]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const gainXp = (amount: number) => setXp((prev) => prev + amount);

  const handlePray = () => {
    playPraySound(soundOn);
    setPrayCount((prev) => {
      const next = prev + 1;
      if (!isRealtimeConfigured) writeLocalPrayCount(next);
      return next;
    });
    gainXp(2);
    incrementGlobalPrayCount(1).then((synced) => {
      if (synced !== null) setPrayCount((prev) => Math.max(prev, synced));
    });
  };

  const handleCheer = () => {
    playChantClapSound(soundOn);
    gainXp(5);
  };

  const handleCompleteLore = (id: string) => {
    if (completedLore.includes(id)) return;
    setCompletedLore((prev) => [...prev, id]);
    gainXp(20);
    showToast('🏛️ 두산 고인물 지식 +1 적립! (+20 XP)');
  };

  const handleToggleEaten = (id: string) => {
    setEatenIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      gainXp(15);
      showToast('🍗 먹산 전투력 상승! (+15 XP)');
      return [...prev, id];
    });
  };

  const handleReadRule = (id: string) => {
    if (readRules.includes(id)) return;
    setReadRules((prev) => [...prev, id]);
    gainXp(10);
  };

  const handleJumpTab = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const { current, pct } = getLevelInfo(xp);

  const navItems: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: '홈', icon: <Home className="w-4 h-4" /> },
    { id: 'dugout', label: '덕아웃', icon: <Smile className="w-4 h-4" /> },
    { id: 'players', label: '선수 3D', icon: <Users className="w-4 h-4" /> },
    { id: 'rules', label: '첫 직관', icon: <Utensils className="w-4 h-4" /> },
    { id: 'lore', label: '족보', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'test', label: '테스트', icon: <Sparkles className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen flex flex-col pb-24 md:pb-12 bg-[#FAF8F1] text-[#202343]">
      {/* Airy Editorial Masthead (Guaranteed 1 row even on 280px Z Fold Cover) */}
      <header className="sticky top-0 z-40 bg-[#FAF8F1]/92 backdrop-blur-md border-b border-[#D7D4C9]/60">
        <div className="max-w-[1140px] mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2">
          <button
            onClick={() => handleJumpTab('home')}
            className="inline-flex items-center gap-2 sm:gap-3 cursor-pointer group shrink-0"
          >
            <i className="bears-diamond-mark" aria-hidden="true" />
            <span className="text-base sm:text-xl font-black tracking-tight text-[#202343] whitespace-nowrap">
              BEARS.OS
            </span>
          </button>

          {/* Clean Text Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleJumpTab(item.id)}
                className={`text-sm font-bold transition cursor-pointer underline-offset-4 ${
                  activeTab === item.id
                    ? 'text-[#202343] underline decoration-2 decoration-[#E25955]'
                    : 'text-[#202343]/65 hover:text-[#202343]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <a
              href="https://seats.hustledoo.kr/"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#202343] px-3.5 py-1.5 text-xs font-extrabold text-[#F7EC9A] hover:bg-[#E25955] hover:text-white transition"
            >
              🪑 잠실 의자 뜯어가기
            </a>
          </nav>

          {/* Subtle Online Presence + Sound + Fan Level Pill */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {isSupabaseReady && (
              <div
                title="지금 잠실 1루(hustledoo.kr)에 실시간 접속 중인 팬 수"
                className="inline-flex items-center gap-1 rounded-full border border-[#C7E7D7] bg-[#ECFDF5] px-2 sm:px-2.5 py-1 sm:py-1.5 text-[10px] sm:text-[11px] font-extrabold text-[#065F46] whitespace-nowrap"
              >
                <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[#10B981] animate-pulse" />
                <span>{onlineCount}명</span>
                <span className="hidden sm:inline">접속</span>
              </div>
            )}

            <button
              onClick={() => {
                setSoundOn((prev) => !prev);
                showToast(!soundOn ? '🔊 사운드 ON' : '🔇 사운드 OFF');
              }}
              title="사운드 효과 켜기/끄기"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#D7D4C9] bg-[#FFFDF8] flex items-center justify-center text-[#202343]/75 hover:border-[#202343] transition cursor-pointer shrink-0"
            >
              {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <div className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#D7D4C9] bg-[#FFFDF8] px-2.5 sm:px-3.5 py-1 sm:py-1.5 whitespace-nowrap">
              <span className="text-[11px] font-extrabold text-[#E25955]">LV.{current.lv}</span>
              <span className="hidden sm:inline text-xs font-extrabold text-[#202343]">{current.title}</span>
              <div className="hidden md:block h-1.5 w-14 rounded-full bg-[#ECE8DF] overflow-hidden">
                <div className="h-full bg-[#202343] transition-all" style={{ width: `${pct}%` }} />
              </div>
            </div>

            {authUserId ? (
              <button
                type="button"
                onClick={async () => {
                  await logoutFromHub();
                  showToast('로그아웃되었습니다.');
                }}
                className="rounded-full border border-[#D7D4C9] bg-[#FAF8F1] px-2.5 py-1 sm:py-1.5 text-[10px] sm:text-[11px] font-extrabold text-[#202343]/75 hover:border-[#202343] cursor-pointer whitespace-nowrap"
              >
                로그아웃
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  loginWithKakaoOnHub().catch(() => showToast('⚠️ 카카오 로그인을 시작할 수 없습니다.'));
                }}
                className="rounded-full bg-[#FEE500] px-2.5 sm:px-3.5 py-1 sm:py-1.5 text-[10px] sm:text-xs font-black text-[#191919] hover:brightness-95 transition cursor-pointer whitespace-nowrap"
              >
                로그인
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1140px] w-full mx-auto px-4 sm:px-6 pt-6">
        {activeTab === 'home' && (
          <HeroSection
            prayCount={prayCount}
            soundOn={soundOn}
            onPray={handlePray}
            onCheer={handleCheer}
            onGainXp={gainXp}
            onShowToast={showToast}
            onJumpTab={(t) => handleJumpTab(t)}
          />
        )}
        {activeTab === 'dugout' && (
          <Suspense
            fallback={
              <div className="editorial-card rounded-3xl p-12 text-center text-sm font-bold text-[#202343]/65">
                🐻 허슬두 3D 덕아웃 입장 중...
              </div>
            }
          >
            <DugoutSection
              authUserId={authUserId}
              authDisplayName={authDisplayName}
              onGainXp={gainXp}
              onShowToast={showToast}
            />
          </Suspense>
        )}
        {activeTab === 'players' && (
          <PlayerLabSection
            soundOn={soundOn}
            onGainXp={gainXp}
            onShowToast={showToast}
          />
        )}
        {activeTab === 'lore' && (
          <LoreTimeline
            completedIds={completedLore}
            onCompleteLore={handleCompleteLore}
          />
        )}
        {activeTab === 'rules' && (
          <RulesAndMeoksan
            eatenIds={eatenIds}
            onToggleEaten={handleToggleEaten}
            onReadRule={handleReadRule}
            readRuleIds={readRules}
            onGainXp={gainXp}
            onShowToast={showToast}
          />
        )}
        {activeTab === 'test' && (
          <FanTestSection
            prayCount={prayCount}
            onFinishTest={() => {
              gainXp(50);
              showToast('🎉 두산 입단 티켓 발급 완료! (+50 XP)');
            }}
            onShowToast={showToast}
          />
        )}
      </main>

      {/* Clean Editorial Footer */}
      <footer className="max-w-[1140px] w-full mx-auto px-4 sm:px-6 mt-16 pt-6 border-t border-[#D7D4C9] flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs text-[#202343]/60 gap-2">
        <div>
          <strong className="text-[#202343]">BEARS.OS</strong> · 두산 팬이 만든 비공식 비시즌 놀이터
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="https://seats.hustledoo.kr/"
            className="font-extrabold text-[#202343] underline underline-offset-4 hover:text-[#E25955]"
          >
            🪑 잠실 의자 뜯어가기 (23,750석)
          </a>
          <span>·</span>
          <a
            href="https://daangn.com/kr/share/community/ref/invite-group/bdMLje6zX1V"
            target="_blank"
            rel="noreferrer"
            className="font-extrabold text-[#202343] underline underline-offset-4 hover:text-[#E25955]"
          >
            🥕 당근 두산 모임 참여
          </a>
          <span>·</span>
          <span>최강두산 V7 기원 🐻⚾️</span>
        </div>
      </footer>

      {/* Mobile Bottom Dock (Safe-area aware for Fold/Flip/iPhone) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-[#D7D4C9] bg-[#FFFDF8]/95 backdrop-blur-xl px-1.5 pt-2 safe-bottom-dock">
        <div className="grid grid-cols-6 gap-0.5">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleJumpTab(item.id)}
                className={`flex flex-col items-center justify-center gap-1 rounded-2xl py-2 text-[10px] font-extrabold transition cursor-pointer ${
                  active ? 'bg-[#202343] text-[#FAF8F1]' : 'text-[#202343]/60'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {toast && (
        <div className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full bg-[#202343] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#FAF8F1] shadow-xl whitespace-nowrap">
          {toast}
        </div>
      )}
      <Analytics />
    </div>
  );
}

export default App;
