import React, { useState } from 'react';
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
    <section className="space-y-10 pb-8">
      {/* 1. Iconic Deep Indigo Hero + Tilted Lavender 3D Ticket Stub */}
      <div className="hero-indigo p-7 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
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
            야구장에 깻잎닭강정 먹으러 왔다가 응원가를 외워 버린 사람들.
            3D 타석 게임부터 2026 선수 카드, 첫 직관 치트키까지 다 모아뒀어요.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => onJumpTab('test')}
              className="inline-flex items-center gap-3 rounded-full bg-[#FFB2A8] px-6 py-3.5 text-sm sm:text-base font-extrabold text-[#202343] hover:bg-[#FFCCBA] active:scale-95 transition cursor-pointer"
            >
              내 두산 입단 티켓 뽑기 <span>↗</span>
            </button>
            <button
              onClick={() => onJumpTab('rules')}
              className="text-sm font-bold text-[#FAF8F1] underline underline-offset-4 hover:text-[#FFB2A8] transition cursor-pointer"
            >
              야구가 처음이라면
            </button>
          </div>
        </div>

        {/* Right: Tilted Lavender Ticket Stub holding the real Three.js 3D Baseball! */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="ticket-stub w-full max-w-[360px] px-4 py-3 relative">
            <div className="flex items-center justify-between font-mono-tech text-xs font-bold pb-2 text-[#202343]">
              <span>
                JAMSIL <b className="text-[#863E63]">•</b> OFF-SEASON
              </span>
              <span>ADMIT ONE</span>
            </div>

            <div className="relative rounded-xl bg-[#FAF8F1] border border-[#202343]/10 px-2 pt-2 pb-2">
              <div className="pointer-events-none absolute right-2 top-2 z-20 w-14 h-14 rounded-full bg-[#F3F598] border-2 border-dashed border-[#44432C] -rotate-12 flex items-center justify-center text-center text-[11px] font-black leading-tight text-[#202343]">
                3D 공<br />클릭!
              </div>
              <ThreeBearsStage
                soundOn={soundOn}
                onPitchSpin={() => onGainXp(3)}
              />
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

      {/* 2. 4 Pastel Route Cards (Exact jamsil-recordroom pastel energy!) */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-4xl font-black text-[#202343]">뭐부터 해 볼까?</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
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
            onClick={() => onJumpTab('rules')}
            className="route-butter rounded-[20px] p-5 sm:p-6 text-left relative hover:-translate-y-1 transition cursor-pointer"
          >
            <span className="absolute top-3.5 right-4 text-xl font-bold">↗</span>
            <span className="material-symbols-rounded text-[30px] mb-5 block">confirmation_number</span>
            <h3 className="text-lg sm:text-xl font-black">첫 직관 치트키</h3>
            <p className="text-xs sm:text-sm mt-1.5 opacity-80">자리 줄임말·취소표·다이소템</p>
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

      {/* 3. "나 지금 이게 급해" Quick Call Chips */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-4">
          <h2 className="text-2xl sm:text-3xl font-black text-[#202343]">나 지금 이게 급해</h2>
          <p className="text-sm text-[#202343]/65 mt-1">고인물 직관 선배 호출 버튼</p>
        </div>
        <div className="lg:col-span-8 flex flex-wrap gap-2">
          {[
            { icon: 'event_seat', label: '오석·네석·블석이 뭐야?', tab: 'rules' as const },
            { icon: 'alarm_on', label: '새벽 2시 취소표 꿀팁', tab: 'rules' as const },
            { icon: 'family_restroom', label: '부모님 모시고 가요', tab: 'rules' as const },
            { icon: 'umbrella', label: '비 온대요 ☔', tab: 'rules' as const },
            { icon: 'photo_camera', label: '잠실 인증샷 구도', tab: 'rules' as const },
            { icon: 'lunch_dining', label: '먹산이 뭐예요?', tab: 'rules' as const },
            { icon: 'swords', label: '정수빈 vs 양의지 배틀', tab: 'players' as const },
          ].map((chip) => (
            <button
              key={chip.label}
              onClick={() => onJumpTab(chip.tab)}
              className="pill-chip inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#202343] cursor-pointer"
            >
              <span className="material-symbols-rounded text-[18px] text-[#E25955]">{chip.icon}</span>
              {chip.label}
            </button>
          ))}
          <a
            href="https://seats.hustledoo.kr/"
            target="_blank"
            rel="noreferrer"
            className="pill-chip inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-[#202343] bg-[#DED5F7]"
          >
            <span className="material-symbols-rounded text-[18px] text-[#202343]">stadium</span>
            실제 잠실 좌석 지도 (101~422) ↗
          </a>
        </div>
      </div>

      {/* 4. Soft Lavender Panel: 수빈아 남아줘 기도단 + 떼창 */}
      <div className="rounded-[26px] bg-[#DED5F7] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-3">
          <p className="inline-flex items-center gap-2 text-xs font-extrabold text-[#202343]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#775D9E]" />
            2026 스토브리그 초긴급 · NO.31 FA B등급
          </p>
          <h2 className="text-2xl sm:text-4xl font-black text-[#202343]">
            수빈아 어디 가지 마,
            <br />
            종신 두산 도장 찍자 🙏
          </h2>
          <p className="text-xs sm:text-sm text-[#202343]/75 max-w-lg leading-relaxed">
            양의지 형님 2년 55억 종신 두산 확정! 이제 2026 페어플레이상 수상자 정수빈만 남았다.
            누적 기도 <strong className="text-[#202343] font-mono-tech">{prayCount.toLocaleString()}회</strong> 돌파 중!
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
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

        <div className="lg:col-span-5 rounded-2xl bg-[#FFFDF8]/85 p-5 border border-[#202343]/10 space-y-2">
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

      {/* 5. Real Three.js 3D Random-Speed Useless Baseball Game */}
      <div className="space-y-3">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#202343]">
              쓸모없는데 중독되는 3D 타석 게임 🏏
            </h2>
            <p className="text-xs sm:text-sm text-[#202343]/65 mt-1">
              64km/h 유희관급 아리랑볼 뒤에 165km/h 광속구가 날아옵니다
            </p>
          </div>
        </div>
        <MiracleAtBatGame
          soundOn={soundOn}
          onGainXp={onGainXp}
          onShowToast={onShowToast}
        />
      </div>

      {/* 6. Jamsil LED Jumbotron Meme Maker */}
      <JamsilJumbotron onGainXp={onGainXp} onShowToast={onShowToast} />

      {/* 7. Daily Automated Trend Brief */}
      <DailyTrendBrief />
    </section>
  );
};
