import React, { useState } from 'react';
import { Flame, Volume2, ArrowRight, Trophy, Utensils, ShieldCheck } from 'lucide-react';
import { MiracleAtBatGame } from './MiracleAtBatGame';
import { JamsilJumbotron } from './JamsilJumbotron';
import { ThreeBearsStage } from './ThreeBearsStage';
import { DailyTrendBrief } from './DailyTrendBrief';

interface HeroSectionProps {
  prayCount: number;
  soundOn: boolean;
  onPray: () => void;
  onCheer: () => void;
  onGainXp: (amount: number) => void;
  onShowToast: (msg: string) => void;
  onJumpTab: (tab: 'players' | 'lore' | 'rules' | 'test') => void;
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
  '잠실 아이돌 31번 🔥',
  '프런트 일해라!!',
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

  const triggerPray = (e: React.MouseEvent<HTMLButtonElement>) => {
    onPray();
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

  return (
    <section className="relative space-y-6 pb-8">
      {/* Live Stove League Editorial Ticker */}
      <div className="overflow-hidden rounded-full bg-[#131230] py-2 text-white shadow-xs">
        <div className="animate-marquee flex items-center gap-8 text-xs font-medium tracking-wide">
          {[1, 2].map((loop) => (
            <div key={loop} className="flex items-center gap-8">
              <span className="flex items-center gap-2 font-mono-tech text-[#FF6B70] font-bold">
                <span className="h-2 w-2 rounded-full bg-[#E61E2B] animate-ping" />
                2026.12 STOVE LEAGUE
              </span>
              <span>🔥 양의지 2년 55억 "종신 두산" 확정</span>
              <span className="font-bold text-[#FDE047]">🚨 정수빈 2번째 FA 재계약 협상 중 (기도단 모집)</span>
              <span>⚾ 김원형 감독 2026 팀 ERA 1위 → 2027 V7 정조준</span>
              <span>🍗 대전 성심당 원정 먹산 전설 진행형</span>
              <span>⚾ 2027 개막전까지 잠실 1루 예열 완료</span>
            </div>
          ))}
        </div>
      </div>

      {/* Magazine Cover Split Bento Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: Pinstripe Baseball Jersey Editorial Hero */}
        <div className="lg:col-span-7 pinstripe-bg editorial-card rounded-3xl p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between min-h-[360px]">
          <div className="baseball-seam-bar absolute top-0 left-0 right-0 h-1.5" />

          {/* Subtle Giant Jersey Number Watermark */}
          <div className="pointer-events-none select-none absolute -right-3 -bottom-6 font-display text-[170px] sm:text-[210px] font-black leading-none text-[#131230]/[0.045] tracking-tighter">
            31
          </div>

          <div className="space-y-4 relative z-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#131230] px-3 py-1 text-[11px] font-mono-tech font-bold text-white">
                EST. 1982 // SEOUL JAMSIL
              </span>
              <span className="inline-flex items-center rounded-full border border-[#E61E2B]/30 bg-[#E61E2B]/10 px-3 py-1 text-[11px] font-bold text-[#E61E2B]">
                비공식 고인물 팬 제작
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-black tracking-tight leading-[1.14] text-[#131230]">
              야알못을 3분 만에
              <br />
              <span className="text-[#E61E2B]">잠실 1루 먹산 특공대</span>로
              <br />
              개조하는 입덕 클럽.
            </h1>

            <p className="text-sm sm:text-base text-[#131230]/70 max-w-xl leading-relaxed">
              비시즌이라 야구 없어서 미쳐버린 두산 고인물 팬이 직접 만들었습니다.{' '}
              <strong className="text-[#131230]">1982 OB 원년 우승</strong>부터{' '}
              <strong className="text-[#E61E2B]">2026 정수빈 FA 재계약</strong>, 9회말 끝내기 게임,
              잠실 전광판 생성기까지 한 번에 즐기세요.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5 relative z-10">
            <button
              onClick={() => onJumpTab('players')}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#131230] px-5 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:bg-[#E61E2B] active:scale-95 cursor-pointer"
            >
              🃏 2026 선수 3D 카드 & 가챠
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onJumpTab('test')}
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#131230]/15 bg-white px-5 py-3.5 text-sm font-extrabold text-[#131230] transition hover:border-[#131230] active:scale-95 cursor-pointer"
            >
              입덕 유형 테스트
            </button>
          </div>
        </div>

        {/* Right: Interactive Three.js 3D Baseball Stage */}
        <div className="lg:col-span-5 editorial-card rounded-3xl p-5 flex flex-col justify-between">
          <ThreeBearsStage
            soundOn={soundOn}
            onPitchSpin={() => onGainXp(3)}
          />
        </div>
      </div>

      {/* Urgent Prayer + Virtual Chant Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 varsity-card rounded-3xl p-5 relative overflow-hidden">
            <div className="flex items-center justify-between mb-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E61E2B] px-2.5 py-0.5 text-[10px] font-mono-tech font-bold text-white">
                <Flame className="w-3 h-3" />
                STOVE LEAGUE EMERGENCY
              </span>
              <span className="text-xs font-mono-tech text-white/55">NO.31 // FA B등급</span>
            </div>

            <h2 className="text-lg font-extrabold text-white">
              🚨 정수빈 종신 두산 기원 100만 클릭
            </h2>
            <p className="text-xs text-white/70 mt-1 leading-relaxed">
              양의지 형님 종신 두산 확정! 이제 2026 페어플레이상 수상자 정수빈만 도장 찍으면 된다.
              누를 때마다 XP +2 적립 & 프런트 텔레파시 전송!
            </p>

            <div className="mt-4 flex items-end justify-between gap-2">
              <div>
                <div className="text-[11px] font-mono-tech text-white/50">누적 간절함 지수</div>
                <div className="font-mono-tech text-3xl font-extrabold text-white tabular-nums">
                  {prayCount.toLocaleString()}
                </div>
              </div>

              <button
                onClick={triggerPray}
                className="relative overflow-visible rounded-2xl bg-[#E61E2B] px-5 py-3 text-sm font-extrabold text-white shadow-lg transition hover:brightness-110 active:scale-90 cursor-pointer select-none"
              >
                🙏 수빈아 남아가자!
                {pops.map((p) => (
                  <span
                    key={p.id}
                    style={{ left: p.x, top: p.y }}
                    className="animate-float-pop pointer-events-none absolute -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[11px] font-extrabold text-[#131230] shadow-lg z-30"
                  >
                    {p.text}
                  </span>
                ))}
              </button>
            </div>
          </div>

          {/* Widget 2: Virtual Jamsil 1st Base Chant Card */}
        <div className="lg:col-span-5 editorial-card rounded-3xl p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono-tech font-extrabold text-[#131230]/55">
                JAMSIL 1F // VIRTUAL CHANT
              </span>
              <Volume2
                className={`w-4 h-4 ${
                  isChanting ? 'text-[#E61E2B] scale-125' : 'text-[#131230]/40'
                } transition`}
              />
            </div>

            <div className="my-3 rounded-2xl bg-[#F7F5F0] border border-[#E4DFD5] p-3.5 text-center">
              <div
                className={`text-base sm:text-lg font-black transition-transform ${
                  isChanting ? 'scale-105 text-[#E61E2B]' : 'text-[#131230]'
                }`}
              >
                "{CHANT_LINES[chantIdx]}"
              </div>
              <div className="mt-2 flex justify-center gap-1">
                {Array.from({ length: 12 }).map((_, i) => (
                  <span
                    key={i}
                    className={`w-1.5 rounded-full transition-all duration-200 ${
                      isChanting ? 'bg-[#E61E2B]' : 'bg-[#131230]/20'
                    }`}
                    style={{
                      height: isChanting ? `${10 + ((i * 7) % 18)}px` : '6px',
                    }}
                  />
                ))}
              </div>
            </div>

            <button
              onClick={triggerChant}
              className="w-full rounded-xl bg-[#F7F5F0] border border-[#131230]/15 py-2.5 text-xs font-extrabold text-[#131230] transition hover:bg-[#131230] hover:text-white active:scale-95 cursor-pointer"
            >
              📣 비시즌 금단증상 해소용 떼창 지르기 (+5 XP)
            </button>
          </div>
      </div>

      {/* 🔥 KILLER FEATURE 1: 9회말 2아웃 미라클 끝내기 타석 게임 */}
      <div className="space-y-2 pt-2">
        <div className="flex items-center justify-between px-1">
          <span className="font-mono-tech text-xs font-extrabold text-[#131230]">
            ⚾️ MINI GAME // 9회말 2아웃 미라클 타석
          </span>
          <span className="text-[11px] font-medium text-[#131230]/55">
            화면 녹화해서 릴스/쇼츠 챌린지 ㄱㄱ
          </span>
        </div>
        <MiracleAtBatGame
          soundOn={soundOn}
          onGainXp={onGainXp}
          onShowToast={onShowToast}
        />
      </div>

      {/* 🔥 KILLER FEATURE 2: 잠실 야구장 LED 전광판 주접 생성기 */}
      <JamsilJumbotron onGainXp={onGainXp} onShowToast={onShowToast} />

      {/* 🤖 자동 에이전트 일일 동향 브리핑 */}
      <DailyTrendBrief />

      {/* 3 Quick-Access Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          onClick={() => onJumpTab('lore')}
          className="editorial-card editorial-card-hover rounded-2xl p-5 text-left cursor-pointer"
        >
          <Trophy className="w-5 h-5 text-[#E61E2B] mb-2" />
          <div className="text-sm font-extrabold text-[#131230]">V1~V6 & 2026 핫이슈</div>
          <div className="text-xs text-[#131230]/60 mt-1">
            OB 원년 우승, 7년 연속 KS, 허경민 7년 밈, 김원형 매직까지
          </div>
        </button>

        <button
          onClick={() => onJumpTab('rules')}
          className="editorial-card editorial-card-hover rounded-2xl p-5 text-left cursor-pointer"
        >
          <Utensils className="w-5 h-5 text-[#131230] mb-2" />
          <div className="text-sm font-extrabold text-[#131230]">야구 룰 + 먹산 로드맵</div>
          <div className="text-xs text-[#131230]/60 mt-1">
            인필드 플라이부터 깻잎닭강정·대전 성심당 완판 루트까지
          </div>
        </button>

        <button
          onClick={() => onJumpTab('players')}
          className="editorial-card editorial-card-hover rounded-2xl p-5 text-left cursor-pointer"
        >
          <ShieldCheck className="w-5 h-5 text-[#E61E2B] mb-2" />
          <div className="text-sm font-extrabold text-[#131230]">2026 선수 3D 카드 & 배틀</div>
          <div className="text-xs text-[#131230]/60 mt-1">
            곽빈·김택연·정수빈·안재석·박준순 3D 홀로그램 가챠 & VS 배틀
          </div>
        </button>
      </div>
    </section>
  );
};
