import React, { useState, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { HeroSection } from './components/HeroSection';
import { PlayerLabSection } from './components/PlayerLabSection';
import { LoreTimeline } from './components/LoreTimeline';
import { RulesAndMeoksan } from './components/RulesAndMeoksan';
import { FanTestSection } from './components/FanTestSection';
import { Home, BookOpen, Utensils, Sparkles, Volume2, VolumeX, Users } from 'lucide-react';
import {
  fetchGlobalPrayCount,
  incrementGlobalPrayCount,
  isRealtimeConfigured,
} from './lib/realtimeCounter';
import { playPraySound, playChantClapSound } from './utils/soundFx';

type TabId = 'home' | 'players' | 'lore' | 'rules' | 'test';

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
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [xp, setXp] = useState<number>(() => {
    const saved = localStorage.getItem('bears_os_xp');
    return saved ? Number(saved) : 10;
  });
  const [prayCount, setPrayCount] = useState<number>(() => {
    const saved = localStorage.getItem('bears_os_pray');
    return saved ? Number(saved) : 31982;
  });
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
  const [toast, setToast] = useState<string | null>(null);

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

  useEffect(() => {
    localStorage.setItem('bears_os_xp', String(xp));
  }, [xp]);

  useEffect(() => {
    localStorage.setItem('bears_os_pray', String(prayCount));
  }, [prayCount]);

  useEffect(() => {
    localStorage.setItem('bears_os_lore', JSON.stringify(completedLore));
  }, [completedLore]);

  useEffect(() => {
    localStorage.setItem('bears_os_eaten', JSON.stringify(eatenIds));
  }, [eatenIds]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const gainXp = (amount: number) => {
    setXp((prev) => prev + amount);
  };

  const handlePray = () => {
    playPraySound(soundOn);
    setPrayCount((prev) => prev + 1);
    gainXp(2);
    incrementGlobalPrayCount(1).then((synced) => {
      if (synced !== null) {
        setPrayCount((prev) => Math.max(prev, synced));
      }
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

  const { current, next, pct } = getLevelInfo(xp);

  const navItems: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: '홈', icon: <Home className="w-4 h-4" /> },
    { id: 'players', label: '선수3D', icon: <Users className="w-4 h-4" /> },
    { id: 'lore', label: '연대기', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'rules', label: '룰·먹산', icon: <Utensils className="w-4 h-4" /> },
    { id: 'test', label: '테스트', icon: <Sparkles className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen flex flex-col pb-24 md:pb-12">
      {/* Crisp Editorial Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-[#E4DFD5] bg-[#F7F5F0]/90 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          {/* Varsity Logo */}
          <button
            onClick={() => handleJumpTab('home')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-[#131230] flex items-center justify-center font-display font-black text-white text-base shadow-sm group-hover:bg-[#E61E2B] transition">
              D
            </div>
            <div className="text-left">
              <div className="font-display text-sm font-black tracking-tight text-[#131230] flex items-center gap-1.5">
                BEARS.OS
                <span className="rounded-md bg-[#E61E2B] px-1.5 py-0.5 font-mono-tech text-[9px] text-white font-bold">
                  1982
                </span>
              </div>
              <div className="text-[10px] font-medium text-[#131230]/55 hidden sm:block">
                두산 베어스 비시즌 입덕 클럽
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 rounded-full border border-[#E4DFD5] bg-white p-1 shadow-xs">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleJumpTab(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                  activeTab === item.id
                    ? 'bg-[#131230] text-white'
                    : 'text-[#131230]/65 hover:text-[#131230] hover:bg-[#F7F5F0]'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right: Sound Toggle + Fan Level Pill */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setSoundOn((prev) => !prev);
                showToast(!soundOn ? '🔊 잠실 1루 사운드 ON!' : '🔇 사운드 OFF');
              }}
              title="사운드 효과 켜기/끄기"
              className="w-9 h-9 rounded-xl border border-[#E4DFD5] bg-white flex items-center justify-center text-[#131230]/75 hover:border-[#131230] hover:text-[#131230] transition cursor-pointer"
            >
              {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <div className="flex items-center gap-2.5 rounded-2xl border border-[#E4DFD5] bg-white px-3 py-1.5">
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-mono-tech text-[10px] font-extrabold text-[#E61E2B]">
                    LV.{current.lv}
                  </span>
                  <span className="text-xs font-extrabold text-[#131230]">{current.title}</span>
                </div>
                <div className="mt-1 h-1.5 w-20 sm:w-24 rounded-full bg-[#ECE8DF] overflow-hidden">
                  <div
                    className="h-full bg-[#131230] transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
              <div className="font-mono-tech text-[11px] font-bold text-[#131230]/50 hidden sm:block">
                {xp} XP {next ? `/ ${next.minXp}` : 'MAX'}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 pt-5">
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
              showToast('🎉 두산 팬 유형 판정 완료! (+50 XP) 포스터 저장해서 쓰레드 ㄱㄱ');
            }}
            onShowToast={showToast}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="max-w-5xl w-full mx-auto px-4 mt-14 pt-6 border-t border-[#E4DFD5] text-center sm:flex sm:items-center sm:justify-between text-xs text-[#131230]/50 space-y-2 sm:space-y-0">
        <div className="font-mono-tech font-bold">
          BEARS.OS // MADE BY A DIE-HARD DOOSAN FAN
        </div>
        <div className="font-medium">
          최강두산 V7 기원 · 잠실 1루에서 만나요 🐻⚾️
        </div>
      </footer>

      {/* Mobile Thumb-Friendly Bottom Dock */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-[#E4DFD5] bg-white/95 backdrop-blur-xl px-2 py-2 shadow-[0_-6px_20px_rgba(19,18,48,0.06)]">
        <div className="grid grid-cols-5 gap-1">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleJumpTab(item.id)}
                className={`flex flex-col items-center justify-center gap-1 rounded-xl py-2 text-[10px] font-extrabold transition cursor-pointer ${
                  active
                    ? 'bg-[#131230] text-white'
                    : 'text-[#131230]/55 active:bg-[#F7F5F0]'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Floating Toast Notification */}
      {toast && (
        <div className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full bg-[#131230] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-xl whitespace-nowrap">
          {toast}
        </div>
      )}
      <Analytics />
    </div>
  );
}

export default App;
