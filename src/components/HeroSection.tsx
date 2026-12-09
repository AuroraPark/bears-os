import React, { useState, useEffect, Suspense, lazy } from 'react';
import { JamsilJumbotron } from './JamsilJumbotron';
import { DailyTrendBrief } from './DailyTrendBrief';
import { DailyDoosanQuiz } from './DailyDoosanQuiz';
import { isRealtimeConfigured } from '../lib/realtimeCounter';
import { supabase } from '../lib/supabaseClient';

const TOTAL_JAMSIL_SEATS = 23750;

// Lazy-load heavy Three.js components so mobile first-paint is super fast!
const ThreeBearsStage = lazy(() =>
  import('./ThreeBearsStage').then((m) => ({ default: m.ThreeBearsStage }))
);
const MiracleAtBatGame = lazy(() =>
  import('./MiracleAtBatGame').then((m) => ({ default: m.MiracleAtBatGame }))
);

interface HeroSectionProps {
  prayCount: number;
  soundOn: boolean;
  onPray: () => void;
  onCheer: () => void;
  onGainXp: (amount: number) => void;
  onShowToast: (msg: string) => void;
  onJumpTab: (tab: 'dugout' | 'players' | 'lore' | 'rules' | 'test') => void;
}

interface FloatingPop {
  id: number;
  text: string;
  x: number;
  y: number;
}

const PRAY_MESSAGES = [
  '수빈아 어디 가지 마!!',
  '종신 두산 가자 🐻',
  '도장 쾅!! ✍️',
  '잠실 아이돌 31번',
  'V7 가보자고 ⚡',
];

const CHANT_LINES = [
  '최강두산 승리하리라!!',
  '야! 야! 야! 두산!!',
  '승리를 위하여~ 📣',
  '허슬두! 미라클 두산!!',
  '먹산 특공대 출동 🍗',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  prayCount,
  soundOn,
  onPray,
  onCheer,
  onGainXp,
  onShowToast,
  onJumpTab,
}) => {
  const [pops, setPops] = useState<FloatingPop[]>([]);
  const [chantIdx, setChantIdx] = useState(0);
  const [isChanting, setIsChanting] = useState(false);
  const [prayBump, setPrayBump] = useState(false);
  const [show3DGame, setShow3DGame] = useState(false);
  const [claimedChairs, setClaimedChairs] = useState<number>(0);

  useEffect(() => {
    const client = supabase;
    if (!client) return;
    client
      .from('seat_claims')
      .select('*', { count: 'exact', head: true })
      .then(({ count }) => {
        if (typeof count === 'number') setClaimedChairs(count);
      });
  }, []);

  const triggerPray = (e: React.MouseEvent<HTMLButtonElement>) => {
    onPray();
    setPrayBump(true);
    setTimeout(() => setPrayBump(false), 180);
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now() + Math.random();
    const text = PRAY_MESSAGES[Math.floor(Math.random() * PRAY_MESSAGES.length)];
    setPops((prev) => [...prev.slice(-8), { id, text, x, y }]);
    setTimeout(() => {
      setPops((prev) => prev.filter((p) => p.id !== id));
    }, 850);
  };

  const triggerChant = () => {
    onCheer();
    setChantIdx((prev) => (prev + 1) % CHANT_LINES.length);
    setIsChanting(true);
    setTimeout(() => setIsChanting(false), 600);
  };

  const scrollToJumbotron = () => {
    document.getElementById('jumbotron-studio')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="space-y-10 pb-8">
      {/* 1. Focused 1-Second Decision Hero (Fold/Duo/Wide hinge-aware 2-pane) */}
      <div className="hero-indigo p-5 sm:p-10 lg:p-12 fold-two-pane">
        <div className="space-y-4 sm:space-y-5 min-w-0">
          <p className="inline-flex items-center gap-2.5 text-sm font-bold text-[#FAF8F1]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFB2A8]" />
            2026 스토브리그 · HUSTLEDOO.KR
          </p>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-[#FAF8F1] leading-[1.1]">
            야구는 쉬어도,
            <br />
            <span className="text-[#FFB2A8]">두산 영업</span>은 못 참지
            <span className="text-[#FFB2A8]">.</span>
          </h1>

          <p className="text-sm sm:text-base text-[#EDEBF3]/90 leading-relaxed max-w-lg">
            잠실 전광판 한 장 만들어 친구한테 <strong>먹산 초대장</strong> 보내고,
            실제 101~422 좌석 지도와 첫 직관 치트키까지 한 번에 끝내세요.
          </p>

          {/* Primary Actions: Chair Event + Jumbotron */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="https://seats.hustledoo.kr/"
              className="inline-flex items-center gap-2 rounded-full bg-[#F7EC9A] px-6 py-3.5 text-sm sm:text-base font-black text-[#202343] hover:bg-[#FFB2A8] active:scale-95 transition shadow-md"
            >
              🪑 잠실 의자 뜯어가기 ({(TOTAL_JAMSIL_SEATS - claimedChairs).toLocaleString()}석 남음) →
            </a>
            <button
              onClick={() => onJumpTab('dugout')}
              className="inline-flex items-center gap-2 rounded-full bg-[#FFB2A8] px-5 py-3.5 text-sm font-black text-[#202343] hover:bg-[#FFCCBA] active:scale-95 transition cursor-pointer"
            >
              🐻 3D 곰돌이 덕아웃 →
            </button>
            <button
              onClick={scrollToJumbotron}
              className="inline-flex items-center gap-2 rounded-full bg-white/12 border border-white/25 px-5 py-3.5 text-sm font-extrabold text-[#FAF8F1] hover:bg-white/20 active:scale-95 transition cursor-pointer"
            >
              🏟️ 먹산 초대장 ↓
            </button>
          </div>
        </div>

        {/* Right: Lazy-loaded 3D Ticket Stub */}
        <div className="flex justify-center min-w-0">
          <div className="ticket-stub w-full max-w-[350px] px-4 py-3 relative">
            <div className="flex items-center justify-between font-mono-tech text-xs font-bold pb-2 text-[#202343]">
              <span>
                JAMSIL <b className="text-[#863E63]">•</b> OFF-SEASON
              </span>
              <span>ADMIT ONE</span>
            </div>

            <div className="relative rounded-xl bg-[#FAF8F1] border border-[#202343]/10 px-2 pt-2 pb-2 min-h-[270px] flex items-center justify-center">
              <div className="pointer-events-none absolute right-2 top-2 z-20 w-14 h-14 rounded-full bg-[#F3F598] border-2 border-dashed border-[#44432C] -rotate-12 flex items-center justify-center text-center text-[11px] font-black leading-tight text-[#202343]">
                3D 공<br />클릭!
              </div>
              <Suspense
                fallback={
                  <div className="text-xs font-mono-tech font-bold text-[#202343]/50">
                    3D 야구공 로딩 중... ⚾️
                  </div>
                }
              >
                <ThreeBearsStage soundOn={soundOn} onPitchSpin={() => onGainXp(3)} />
              </Suspense>
            </div>

            <div className="mt-3 pt-2.5 border-t-2 border-dashed border-[#ADA4BE] flex items-center justify-between">
              <div>
                <div className="text-[10px] font-semibold text-[#202343]/70">
                  BEARS.OS 팬 입단권
                </div>
                <div className="text-base font-black text-[#202343]">오늘부터 우리 편</div>
              </div>
              <div
                className="h-7 w-16"
                style={{
                  background:
                    'repeating-linear-gradient(90deg, #202343 0 2px, transparent 2px 4px, #202343 4px 7px, transparent 7px 10px, #202343 10px 11px, transparent 11px 14px)',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 2. HOT ISSUE SECTION: NO.31 정수빈 종신 두산 실시간 기도 카운터 (Fold/Duo 2-pane) */}
      <div className="rounded-[26px] bg-[#DED5F7] p-5 sm:p-8 fold-two-pane">
        <div className="space-y-3 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#202343]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E25955] animate-pulse" />
              🔥 지금 제일 핫한 코너 · NO.31 정수빈 FA
            </span>
            <span className="rounded-full bg-[#FFFDF8] px-2.5 py-0.5 font-mono-tech text-[10px] font-extrabold text-[#202343]/70">
              {isRealtimeConfigured
                ? '🟢 전국 실시간 DB 집계'
                : '📱 내 브라우저 누적 기록'}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-[#202343]">
            수빈아 어디 가지 마, 종신 두산 도장 찍자 🙏
          </h2>

          {/* Big, unmistakable live counter readout */}
          <div className="inline-flex items-baseline gap-3 rounded-2xl bg-[#FFFDF8] border-2 border-[#202343]/15 px-5 py-3 shadow-xs">
            <span className="text-xs font-extrabold text-[#202343]/65">
              {isRealtimeConfigured ? '전국 팬 누적' : '내 기도 누적'}
            </span>
            <span
              className={`font-mono-tech text-3xl sm:text-4xl font-black text-[#E25955] tabular-nums transition-transform duration-150 ${
                prayBump ? 'scale-125' : 'scale-100'
              }`}
            >
              {prayCount.toLocaleString()}
            </span>
            <span className="text-sm font-black text-[#202343]">회</span>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              onClick={triggerPray}
              className="relative overflow-visible rounded-full bg-[#202343] px-6 py-3.5 text-sm font-extrabold text-[#FAF8F1] hover:bg-[#323766] active:scale-95 transition cursor-pointer select-none"
            >
              🙏 정수빈 재계약 기도 (+1)
              {pops.map((p) => (
                <span
                  key={p.id}
                  style={{ left: p.x, top: p.y }}
                  className="animate-float-pop pointer-events-none absolute -translate-x-1/2 whitespace-nowrap rounded-full bg-[#F3F598] px-3 py-1 text-[11px] font-black text-[#202343] shadow-md z-30"
                >
                  {p.text}
                </span>
              ))}
            </button>

            <button
              onClick={triggerChant}
              className="rounded-full bg-[#FFFDF8] border border-[#202343]/20 px-5 py-3.5 text-sm font-extrabold text-[#202343] hover:border-[#202343] active:scale-95 transition cursor-pointer"
            >
              📣 "{CHANT_LINES[chantIdx]}"
            </button>
          </div>
        </div>

        <div className="rounded-2xl bg-[#FFFDF8]/85 p-4 sm:p-5 border border-[#202343]/10 space-y-2 min-w-0">
          <div className="flex items-center justify-between text-xs font-bold text-[#202343]/65">
            <span>비시즌 떼창 리듬</span>
            <span className="font-mono-tech">{isChanting ? 'LIVE CLAP!' : 'READY'}</span>
          </div>
          <div className="flex items-end justify-center gap-1.5 h-12 py-2">
            {Array.from({ length: 14 }).map((_, i) => (
              <span
                key={i}
                className={`w-2 rounded-full transition-all duration-200 ${
                  isChanting ? 'bg-[#E25955]' : 'bg-[#202343]/20'
                }`}
                style={{
                  height: isChanting ? `${14 + ((i * 9) % 26)}px` : '8px',
                }}
              />
            ))}
          </div>
          <p className="text-[11px] text-center text-[#202343]/65 font-medium">
            버튼 누르면 잠실 1루 "짝짝 짝짝짝!" 5박자 사운드가 터져요
          </p>
        </div>
      </div>

      {/* 3. PRIMARY VIRAL FUNNEL: 전광판 한 장 → 공유 → 먹산 초대장 */}
      <JamsilJumbotron
        onGainXp={onGainXp}
        onShowToast={onShowToast}
        onJumpTest={() => onJumpTab('test')}
      />

      {/* 3. 4 Pastel Route Cards (Clear Navigation Hierarchy) */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-black text-[#202343]">더 놀아 볼까?</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            onClick={() => onJumpTab('rules')}
            className="route-butter rounded-[20px] p-5 sm:p-6 text-left relative hover:-translate-y-1 transition cursor-pointer"
          >
            <span className="absolute top-3.5 right-4 text-xl font-bold">↗</span>
            <span className="material-symbols-rounded text-[30px] mb-5 block">confirmation_number</span>
            <h3 className="text-lg sm:text-xl font-black">첫 직관 치트키</h3>
            <p className="text-xs sm:text-sm mt-1.5 opacity-80">자리·취소표·다이소템·당근모임</p>
          </button>

          <button
            onClick={() => onJumpTab('players')}
            className="route-lavender rounded-[20px] p-5 sm:p-6 text-left relative hover:-translate-y-1 transition cursor-pointer"
          >
            <span className="absolute top-3.5 right-4 text-xl font-bold">↗</span>
            <span className="material-symbols-rounded text-[30px] mb-5 block">style</span>
            <h3 className="text-lg sm:text-xl font-black">선수 3D 카드</h3>
            <p className="text-xs sm:text-sm mt-1.5 opacity-80">2026 로스터 가챠 & 배틀</p>
          </button>

          <button
            onClick={() => onJumpTab('lore')}
            className="route-mint rounded-[20px] p-5 sm:p-6 text-left relative hover:-translate-y-1 transition cursor-pointer"
          >
            <span className="absolute top-3.5 right-4 text-xl font-bold">↗</span>
            <span className="material-symbols-rounded text-[30px] mb-5 block">menu_book</span>
            <h3 className="text-lg sm:text-xl font-black">곰들의 족보</h3>
            <p className="text-xs sm:text-sm mt-1.5 opacity-80">1982 OB부터 2026 스토브리그</p>
          </button>

          <button
            onClick={() => onJumpTab('test')}
            className="route-blush rounded-[20px] p-5 sm:p-6 text-left relative hover:-translate-y-1 transition cursor-pointer"
          >
            <span className="absolute top-3.5 right-4 text-xl font-bold">↗</span>
            <span className="material-symbols-rounded text-[30px] mb-5 block">auto_awesome</span>
            <h3 className="text-lg sm:text-xl font-black">내 팬 보직은?</h3>
            <p className="text-xs sm:text-sm mt-1.5 opacity-80">4:5 입단 티켓 PNG 발급</p>
          </button>
        </div>
      </div>

      {/* 5. Transparent Daily Trend Brief (Facts vs Fan Wish separated) */}
      <DailyTrendBrief />

      {/* 5.5 Daily 1-Question Doosan Quiz */}
      <DailyDoosanQuiz onGainXp={onGainXp} onShowToast={onShowToast} />

      {/* 6. On-demand 3D Batting Game (Zero initial mobile clutter!) */}
      <div className="space-y-3">
        {!show3DGame ? (
          <div className="editorial-card rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="font-mono-tech text-[11px] font-extrabold text-[#E25955]">
                BONUS MINI GAME // THREE.JS 3D
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-[#202343] mt-0.5">
                쓸모없는데 중독되는 3D 랜덤 구속 타석 게임 🏏
              </h2>
              <p className="text-xs text-[#202343]/65 mt-1">
                64km/h 유희관급 아리랑볼 뒤에 165km/h 광속구가 날아옵니다. 모바일 데이터 아끼려고 누를 때만 켜지게 해뒀어요!
              </p>
            </div>
            <button
              onClick={() => setShow3DGame(true)}
              className="shrink-0 rounded-full bg-[#202343] px-6 py-3.5 text-sm font-extrabold text-[#FAF8F1] hover:bg-[#E25955] active:scale-95 transition cursor-pointer"
            >
              🏏 3D 타석 입장하기
            </button>
          </div>
        ) : (
          <Suspense
            fallback={
              <div className="editorial-card rounded-3xl p-10 text-center text-sm font-bold text-[#202343]/60">
                3D 잠실 구장 불러오는 중... ⚾️
              </div>
            }
          >
            <MiracleAtBatGame
              soundOn={soundOn}
              onGainXp={onGainXp}
              onShowToast={onShowToast}
            />
          </Suspense>
        )}
      </div>
    </section>
  );
};
