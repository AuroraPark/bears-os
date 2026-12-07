import React, { useState } from 'react';
import { BASEBALL_RULES, STADIUM_SENSE_RULES, MEOKSAN_MENU } from '../data/bearsData';
import { GuideHubSection } from './GuideHubSection';
import { BookMarked, MapPin, Utensils, Check, ChevronDown, ChevronUp, Compass } from 'lucide-react';

interface RulesAndMeoksanProps {
  eatenIds: string[];
  onToggleEaten: (id: string) => void;
  onReadRule: (id: string) => void;
  readRuleIds: string[];
  onGainXp: (amount: number) => void;
  onShowToast: (msg: string) => void;
}

export const RulesAndMeoksan: React.FC<RulesAndMeoksanProps> = ({
  eatenIds,
  onToggleEaten,
  onReadRule,
  readRuleIds,
  onGainXp,
  onShowToast,
}) => {
  const [subTab, setSubTab] = useState<'guide' | 'baseball' | 'stadium' | 'meoksan'>('guide');
  const [openId, setOpenId] = useState<string | null>('strike-ball');

  const totalPower = MEOKSAN_MENU.reduce((acc, m) => acc + m.power, 0);
  const currentPower = MEOKSAN_MENU.filter((m) => eatenIds.includes(m.id)).reduce(
    (acc, m) => acc + m.power,
    0
  );
  const powerPct = Math.round((currentPower / totalPower) * 100);

  const toggleRule = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
    onReadRule(id);
  };

  const activeRules = subTab === 'baseball' ? BASEBALL_RULES : STADIUM_SENSE_RULES;

  return (
    <section className="space-y-5">
      {/* Sub Navigation */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 rounded-2xl bg-white p-1.5 border border-[#E4DFD5] shadow-xs">
        <button
          onClick={() => setSubTab('guide')}
          className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs sm:text-sm font-extrabold transition cursor-pointer ${
            subTab === 'guide'
              ? 'bg-[#E61E2B] text-white'
              : 'text-[#131230]/65 hover:text-[#131230]'
          }`}
        >
          <Compass className="w-4 h-4" />
          직관 생존백과
        </button>

        <button
          onClick={() => {
            setSubTab('baseball');
            setOpenId(BASEBALL_RULES[0].id);
          }}
          className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs sm:text-sm font-extrabold transition cursor-pointer ${
            subTab === 'baseball'
              ? 'bg-[#131230] text-white'
              : 'text-[#131230]/65 hover:text-[#131230]'
          }`}
        >
          <BookMarked className="w-4 h-4" />
          3분 야구 룰
        </button>

        <button
          onClick={() => {
            setSubTab('stadium');
            setOpenId(STADIUM_SENSE_RULES[0].id);
          }}
          className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs sm:text-sm font-extrabold transition cursor-pointer ${
            subTab === 'stadium'
              ? 'bg-[#131230] text-white'
              : 'text-[#131230]/65 hover:text-[#131230]'
          }`}
        >
          <MapPin className="w-4 h-4" />
          잠실 센스 룰
        </button>

        <button
          onClick={() => setSubTab('meoksan')}
          className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs sm:text-sm font-extrabold transition cursor-pointer ${
            subTab === 'meoksan'
              ? 'bg-[#131230] text-white'
              : 'text-[#131230]/65 hover:text-[#131230]'
          }`}
        >
          <Utensils className="w-4 h-4" />
          먹산 로드맵
        </button>
      </div>

      {/* New Survival Guide Hub */}
      {subTab === 'guide' && (
        <GuideHubSection onGainXp={onGainXp} onShowToast={onShowToast} />
      )}

      {/* Rules Accordion View */}
      {(subTab === 'baseball' || subTab === 'stadium') && (
        <div className="space-y-3">
          {subTab === 'baseball' && (
            <div className="editorial-card rounded-3xl p-5 flex flex-col sm:flex-row items-center gap-5">
              {/* Crisp Baseball Diamond SVG */}
              <svg viewBox="0 0 180 180" className="w-32 h-32 shrink-0">
                <rect
                  x="42"
                  y="42"
                  width="96"
                  height="96"
                  rx="8"
                  transform="rotate(45 90 90)"
                  fill="#F7F5F0"
                  stroke="#131230"
                  strokeWidth="3"
                />
                <circle cx="90" cy="90" r="8" fill="#E61E2B" />
                <text x="90" y="24" textAnchor="middle" fill="#131230" fontSize="11" fontWeight="800">2루</text>
                <text x="160" y="94" textAnchor="middle" fill="#E61E2B" fontSize="11" fontWeight="900">1루(두산홈)</text>
                <text x="20" y="94" textAnchor="middle" fill="#64748B" fontSize="11" fontWeight="700">3루</text>
                <text x="90" y="168" textAnchor="middle" fill="#131230" fontSize="11" fontWeight="900">홈(득점!)</text>
              </svg>
              <div className="space-y-1.5 text-center sm:text-left">
                <div className="text-xs font-mono-tech font-extrabold text-[#E61E2B]">
                  BASEBALL 101 // 초간단 원리
                </div>
                <h3 className="text-lg font-black text-[#131230]">
                  공 치고 → 1루 → 2루 → 3루 → 홈 밟으면 1점!
                </h3>
                <p className="text-xs sm:text-sm text-[#131230]/70 leading-relaxed">
                  9회까지 더 많이 홈을 밟는 팀이 이깁니다. 아래 카드 눌러서{' '}
                  <strong className="text-[#131230]">고인물식 두산 번역</strong>만 쓱 읽으면 오늘 당장
                  직관 가도 야알못 티 1도 안 남!
                </p>
              </div>
            </div>
          )}

          {activeRules.map((rule) => {
            const isOpen = openId === rule.id;
            const isRead = readRuleIds.includes(rule.id);
            return (
              <div
                key={rule.id}
                className={`editorial-card rounded-2xl overflow-hidden transition ${
                  isOpen ? 'border-[#131230]' : ''
                }`}
              >
                <button
                  onClick={() => toggleRule(rule.id)}
                  className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-tech text-[11px] font-extrabold text-[#E61E2B]">
                        {rule.code}
                      </span>
                      <span className="rounded-md bg-[#F7F5F0] border border-[#E4DFD5] px-2 py-0.5 text-[10px] font-bold text-[#131230]/75">
                        {rule.difficulty}
                      </span>
                      {isRead && (
                        <span className="text-[10px] font-mono-tech font-bold text-[#131230]">
                          ✓ 열람
                        </span>
                      )}
                    </div>
                    <h4 className="text-base sm:text-lg font-black text-[#131230]">{rule.title}</h4>
                    <p className="text-xs text-[#131230]/65 font-medium">{rule.tldr}</p>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#131230] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#131230]/35 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-4 pb-5 sm:px-5 space-y-3 border-t border-[#E4DFD5] pt-4">
                    <p className="text-sm text-[#131230]/80 leading-relaxed">{rule.detail}</p>
                    <div className="rounded-xl bg-[#131230] p-3.5 text-white">
                      <div className="text-[11px] font-mono-tech font-bold text-[#FF6B70] mb-1">
                        🐻 두산 고인물 실전 꿀팁
                      </div>
                      <p className="text-xs sm:text-sm text-white/95 font-medium leading-relaxed">
                        {rule.doosanTwist}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Meoksan Food Roadmap View */}
      {subTab === 'meoksan' && (
        <div className="space-y-4">
          <div className="varsity-card rounded-3xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-mono-tech font-bold text-[#FF6B70]">
                  MEOKSAN BEARS // 공식 먹방 체크리스트
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white mt-1">
                  먹산 베어스 전투력 측정기 🍗🍺
                </h3>
                <p className="text-xs text-white/70 mt-1">
                  야구장 매점과 원정 지역 상권을 완판시키는 두산 팬덤의 위엄! 먹어본 메뉴를 체크해보세요.
                </p>
              </div>
              <div className="text-right">
                <div className="text-[11px] font-mono-tech text-white/60">내 먹산 전투력</div>
                <div className="font-mono-tech text-3xl font-black text-white">
                  {powerPct}%
                </div>
              </div>
            </div>

            <div className="mt-4 h-3 w-full rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full bg-[#E61E2B] transition-all duration-500"
                style={{ width: `${powerPct}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {MEOKSAN_MENU.map((item) => {
              const checked = eatenIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => onToggleEaten(item.id)}
                  className={`editorial-card editorial-card-hover rounded-2xl p-5 cursor-pointer transition ${
                    checked ? 'border-[#131230] ring-2 ring-[#131230]/10' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-block rounded-md bg-[#F7F5F0] border border-[#E4DFD5] px-2 py-0.5 text-[10px] font-mono-tech font-bold text-[#E61E2B]">
                        {item.zone} · {item.tag}
                      </span>
                      <h4 className="text-base font-black text-[#131230] mt-2">{item.name}</h4>
                    </div>
                    <div
                      className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 border-2 transition ${
                        checked
                          ? 'bg-[#131230] border-[#131230] text-white'
                          : 'border-[#E4DFD5] bg-[#F7F5F0] text-transparent'
                      }`}
                    >
                      <Check className="w-4 h-4 stroke-[3]" />
                    </div>
                  </div>

                  <p className="text-xs text-[#131230]/75 mt-2 leading-relaxed">{item.description}</p>
                  <div className="mt-3 rounded-xl bg-[#F7F5F0] px-3 py-2 text-[11px] font-semibold text-[#131230]">
                    💡 {item.tip}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};
