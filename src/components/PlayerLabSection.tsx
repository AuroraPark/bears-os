import React, { useState } from 'react';
import { BEARS_PLAYERS, BearsPlayer } from '../data/playersData';
import { Sparkles, Swords, Shuffle, Flame } from 'lucide-react';
import { playPraySound, playChantClapSound } from '../utils/soundFx';

interface PlayerLabSectionProps {
  soundOn: boolean;
  onGainXp: (amount: number) => void;
  onShowToast: (msg: string) => void;
}

const STAT_LABELS: { key: keyof BearsPlayer['stats']; label: string }[] = [
  { key: 'power', label: '구위 / 파워' },
  { key: 'clutch', label: '미라클 클러치' },
  { key: 'defense', label: '수비 / 안정감' },
  { key: 'charm', label: '입덕 매력도' },
  { key: 'meme', label: '밈 / 주접 지수' },
];

const HoloPlayerCard: React.FC<{ player: BearsPlayer }> = ({ player }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 18,
      ry: (x - 0.5) * 20,
      gx: x * 100,
      gy: y * 100,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const isUR = player.rarity === 'UR';

  return (
    <div style={{ perspective: '1000px' }} className="w-full max-w-md mx-auto">
      <div
        onPointerMove={handleMove}
        onPointerLeave={resetTilt}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: 'transform 0.12s ease-out',
        }}
        className={`relative rounded-3xl p-6 overflow-hidden border-2 shadow-2xl select-none ${
          isUR
            ? 'bg-gradient-to-br from-[#131230] via-[#1E1B4B] to-[#3B0A12] text-white border-[#F59E0B]'
            : 'bg-[#131230] text-white border-[#131230]'
        }`}
      >
        {/* Dynamic 3D Holographic Foil Glare */}
        <div
          className="pointer-events-none absolute inset-0 opacity-30 transition-opacity"
          style={{
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.65), transparent 55%)`,
          }}
        />

        {/* Giant Jersey Number Watermark */}
        <div className="pointer-events-none absolute -right-4 -bottom-8 font-display text-[170px] font-black leading-none text-white/[0.07]">
          {player.number}
        </div>

        {/* Top Bar */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span
            className="rounded-full px-3 py-1 font-mono-tech text-[10px] font-extrabold text-white"
            style={{ backgroundColor: player.accent }}
          >
            {player.rarityLabel}
          </span>
          <span className="font-mono-tech text-xs font-extrabold text-white/60">
            NO.{player.number} · {player.position}
          </span>
        </div>

        {/* Name & Headline */}
        <div className="relative z-10 mt-5">
          <div className="font-mono-tech text-[11px] tracking-widest text-white/50">
            {player.engName}
          </div>
          <div className="flex items-baseline gap-2.5 mt-0.5">
            <h3 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              {player.name}
            </h3>
            <span className="font-display text-2xl font-black text-[#FF6B70]">
              #{player.number}
            </span>
          </div>
          <p className="text-xs sm:text-sm font-bold text-[#FDE047] mt-1.5">
            "{player.headline}"
          </p>
        </div>

        {/* Real 2026 Record Pill */}
        <div className="relative z-10 mt-4 rounded-2xl bg-white/10 border border-white/15 px-3.5 py-2.5">
          <div className="font-mono-tech text-[10px] font-bold text-white/55">
            📊 2026 / 통산 핵심 기록
          </div>
          <div className="text-xs sm:text-sm font-extrabold text-white mt-0.5">
            {player.record2026}
          </div>
        </div>

        {/* Nicknames */}
        <div className="relative z-10 flex flex-wrap gap-1.5 mt-3">
          {player.nicknames.map((n) => (
            <span
              key={n}
              className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-bold text-white/90"
            >
              #{n}
            </span>
          ))}
        </div>

        {/* 5 Stat Bars */}
        <div className="relative z-10 mt-5 space-y-2">
          {STAT_LABELS.map((s) => {
            const val = player.stats[s.key];
            return (
              <div key={s.key} className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-white/75 font-semibold">{s.label}</span>
                  <span className="font-mono-tech font-extrabold text-white">{val}</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${val}%`,
                      backgroundColor: val >= 95 ? '#E61E2B' : '#FFFFFF',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Quirks & TMI */}
        <div className="relative z-10 mt-5 space-y-2 border-t border-white/15 pt-4 text-xs">
          <div>
            <span className="font-extrabold text-[#FF6B70]">💘 입덕 포인트: </span>
            <span className="text-white/85">{player.입덕포인트}</span>
          </div>
          <div>
            <span className="font-extrabold text-[#FDE047]">🔥 고인물 TMI: </span>
            <span className="text-white/85">{player.tmi}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const PlayerLabSection: React.FC<PlayerLabSectionProps> = ({
  soundOn,
  onGainXp,
  onShowToast,
}) => {
  const [mode, setMode] = useState<'gacha' | 'battle'>('gacha');
  const [selected, setSelected] = useState<BearsPlayer>(BEARS_PLAYERS[0]);
  const [isRolling, setIsRolling] = useState(false);

  // Battle State
  const [leftId, setLeftId] = useState<string>('jung-subin');
  const [rightId, setRightId] = useState<string>('yang-euiji');

  const rollGacha = () => {
    if (isRolling) return;
    setIsRolling(true);
    playPraySound(soundOn);

    let ticks = 0;
    const interval = setInterval(() => {
      const rand = BEARS_PLAYERS[Math.floor(Math.random() * BEARS_PLAYERS.length)];
      setSelected(rand);
      ticks++;
      if (ticks >= 10) {
        clearInterval(interval);
        const finalPick = BEARS_PLAYERS[Math.floor(Math.random() * BEARS_PLAYERS.length)];
        setSelected(finalPick);
        setIsRolling(false);
        playChantClapSound(soundOn);
        onGainXp(20);
        onShowToast(`🃏 [${finalPick.rarity}] ${finalPick.name} #${finalPick.number} 획득! (+20 XP)`);
      }
    }, 75);
  };

  const leftPlayer = BEARS_PLAYERS.find((p) => p.id === leftId) || BEARS_PLAYERS[0];
  const rightPlayer = BEARS_PLAYERS.find((p) => p.id === rightId) || BEARS_PLAYERS[1];

  const leftTotal = Object.values(leftPlayer.stats).reduce((a, b) => a + b, 0);
  const rightTotal = Object.values(rightPlayer.stats).reduce((a, b) => a + b, 0);

  return (
    <section className="space-y-6">
      {/* Header + Mode Switcher */}
      <div className="editorial-card rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-mono-tech font-extrabold text-[#E61E2B]">
            <Sparkles className="w-4 h-4" />
            2026 ROSTER + LEGENDS // 3D TRADING CARDS
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#131230] mt-1">
            두산 선수 3D 카드 도감 & 기록 배틀
          </h2>
          <p className="text-xs sm:text-sm text-[#131230]/65 mt-1">
            카드를 마우스/손가락으로 기울이면 3D 홀로그램으로 빛납니다. 실제 2026 기록과 별명·TMI까지 싹 모았습니다!
          </p>
        </div>

        <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-[#F7F5F0] p-1.5 border border-[#E4DFD5] shrink-0">
          <button
            onClick={() => setMode('gacha')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold transition cursor-pointer ${
              mode === 'gacha'
                ? 'bg-[#131230] text-white'
                : 'text-[#131230]/65 hover:text-[#131230]'
            }`}
          >
            <Shuffle className="w-3.5 h-3.5" />
            3D 도감 & 가챠
          </button>
          <button
            onClick={() => setMode('battle')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold transition cursor-pointer ${
              mode === 'battle'
                ? 'bg-[#E61E2B] text-white'
                : 'text-[#131230]/65 hover:text-[#131230]'
            }`}
          >
            <Swords className="w-3.5 h-3.5" />
            선수 기록 배틀
          </button>
        </div>
      </div>

      {mode === 'gacha' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Active 3D Holographic Card */}
          <div className="lg:col-span-6 space-y-4">
            <HoloPlayerCard player={selected} />

            <button
              onClick={rollGacha}
              disabled={isRolling}
              className="w-full max-w-md mx-auto flex items-center justify-center gap-2 rounded-2xl bg-[#E61E2B] py-4 text-sm sm:text-base font-black text-white shadow-lg hover:bg-[#131230] active:scale-95 transition cursor-pointer disabled:opacity-60"
            >
              <Flame className="w-5 h-5" />
              {isRolling ? '운명의 두산 선수 뽑는 중...' : '🎲 오늘 내 최애 선수 가챠 뽑기 (+20 XP)'}
            </button>
          </div>

          {/* Right: 10-Player Interactive Roster Picker */}
          <div className="lg:col-span-6 editorial-card rounded-3xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-black text-[#131230]">
                두산 핵심 10인 로스터 (클릭해서 3D 감상)
              </span>
              <span className="font-mono-tech text-[11px] font-bold text-[#131230]/50">
                UR 2 · SSR 4 · SR 4
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {BEARS_PLAYERS.map((p) => {
                const active = selected.id === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => {
                      setSelected(p);
                      playPraySound(soundOn);
                    }}
                    className={`rounded-2xl p-3.5 text-left border-2 transition cursor-pointer ${
                      active
                        ? 'border-[#131230] bg-[#131230] text-white shadow-md'
                        : 'border-[#E4DFD5] bg-[#F7F5F0]/70 text-[#131230] hover:border-[#131230] hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono-tech text-[10px] font-extrabold px-1.5 py-0.5 rounded ${
                          p.rarity === 'UR'
                            ? 'bg-amber-500 text-white'
                            : p.rarity === 'SSR'
                            ? 'bg-[#E61E2B] text-white'
                            : active
                            ? 'bg-white/20 text-white'
                            : 'bg-[#131230]/10 text-[#131230]'
                        }`}
                      >
                        {p.rarity}
                      </span>
                      <span
                        className={`font-display text-sm font-black ${
                          active ? 'text-[#FF6B70]' : 'text-[#131230]/45'
                        }`}
                      >
                        #{p.number}
                      </span>
                    </div>
                    <div className="text-base font-black mt-1.5">{p.name}</div>
                    <div
                      className={`text-[11px] truncate mt-0.5 ${
                        active ? 'text-white/70' : 'text-[#131230]/60'
                      }`}
                    >
                      {p.nicknames[0]} · {p.position}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* Mode 2: Player Stat Battle */
        <div className="editorial-card rounded-3xl p-5 sm:p-7 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-mono-tech font-bold text-[#131230]/60">
                BLUE CORNER (선수 A)
              </label>
              <select
                value={leftId}
                onChange={(e) => setLeftId(e.target.value)}
                className="w-full rounded-xl border-2 border-[#131230] bg-white px-4 py-3 text-sm font-extrabold text-[#131230]"
              >
                {BEARS_PLAYERS.map((p) => (
                  <option key={p.id} value={p.id}>
                    #{p.number} {p.name} ({p.nicknames[0]})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono-tech font-bold text-[#E61E2B]">
                RED CORNER (선수 B)
              </label>
              <select
                value={rightId}
                onChange={(e) => setRightId(e.target.value)}
                className="w-full rounded-xl border-2 border-[#E61E2B] bg-white px-4 py-3 text-sm font-extrabold text-[#131230]"
              >
                {BEARS_PLAYERS.map((p) => (
                  <option key={p.id} value={p.id}>
                    #{p.number} {p.name} ({p.nicknames[0]})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Head-to-Head Stat Bars */}
          <div className="space-y-4">
            {STAT_LABELS.map((s) => {
              const lv = leftPlayer.stats[s.key];
              const rv = rightPlayer.stats[s.key];
              return (
                <div key={s.key} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-extrabold">
                    <span className={lv >= rv ? 'text-[#131230]' : 'text-[#131230]/45'}>
                      {leftPlayer.name} {lv}
                    </span>
                    <span className="font-mono-tech text-[11px] text-[#131230]/60">{s.label}</span>
                    <span className={rv >= lv ? 'text-[#E61E2B]' : 'text-[#131230]/45'}>
                      {rv} {rightPlayer.name}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="h-2.5 rounded-full bg-[#ECE8DF] overflow-hidden flex justify-end">
                      <div
                        className="h-full bg-[#131230] rounded-full transition-all duration-300"
                        style={{ width: `${lv}%` }}
                      />
                    </div>
                    <div className="h-2.5 rounded-full bg-[#ECE8DF] overflow-hidden">
                      <div
                        className="h-full bg-[#E61E2B] rounded-full transition-all duration-300"
                        style={{ width: `${rv}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Verdict Banner */}
          <div className="varsity-card rounded-2xl p-5 text-center space-y-1.5">
            <div className="font-mono-tech text-[11px] font-bold text-[#FDE047]">
              VERDICT // 종합 전투력 {leftTotal} vs {rightTotal}
            </div>
            <div className="text-lg sm:text-xl font-black text-white">
              {leftTotal === rightTotal
                ? `🤝 ${leftPlayer.name} & ${rightPlayer.name} 우열을 가릴 수 없는 두산의 보물!`
                : leftTotal > rightTotal
                ? `🏆 ${leftPlayer.name} (#${leftPlayer.number}) 판정승! "${leftPlayer.nicknames[0]}" 폼 미쳤다!`
                : `🏆 ${rightPlayer.name} (#${rightPlayer.number}) 판정승! "${rightPlayer.nicknames[0]}" 압도적!`}
            </div>
            <p className="text-xs text-white/70">
              결론: 둘 다 우리 팀이라서 행복하다. (정수빈 선수만 재계약 도장 찍어주세요 🙏)
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
