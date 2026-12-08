import React, { useState, useEffect } from 'react';
import {
  SEAT_ABBR_TABLE,
  TICKETING_TIPS,
  PHOTO_TIPS,
  PARENTS_AND_RAIN_TIPS,
  SHOPPING_ITEMS,
  COMMUNITY_LINKS,
} from '../data/guideData';
import {
  submitFanTip,
  fetchApprovedFanTips,
  isSupabaseReady,
  FanSubmissionRow,
} from '../lib/supabaseClient';

interface GuideHubSectionProps {
  onGainXp: (amount: number) => void;
  onShowToast: (msg: string) => void;
}

const MIcon: React.FC<{ name: string; className?: string }> = ({ name, className = '' }) => (
  <span className={`material-symbols-rounded select-none leading-none ${className}`}>
    {name}
  </span>
);

export const GuideHubSection: React.FC<GuideHubSectionProps> = ({
  onGainXp,
  onShowToast,
}) => {
  const [cat, setCat] = useState<'seats' | 'ticket' | 'photo' | 'shop' | 'community'>('seats');
  const [packed, setPacked] = useState<string[]>(['접이식 휴대용 방석 (2천원)']);
  const [tipCategory, setTipCategory] = useState<'먹산 맛집' | '좌석 꿀팁' | '선수 밈'>('먹산 맛집');
  const [tipNick, setTipNick] = useState('');
  const [tipBody, setTipBody] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [approvedTips, setApprovedTips] = useState<FanSubmissionRow[]>([]);

  useEffect(() => {
    if (cat === 'community' && isSupabaseReady) {
      fetchApprovedFanTips().then(setApprovedTips);
    }
  }, [cat]);

  const handleFanSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tipBody.trim() || submitting) return;

    if (isSupabaseReady) {
      setSubmitting(true);
      const ok = await submitFanTip({
        category: tipCategory,
        nickname: tipNick.trim() || '익명의 두린이',
        title: tipBody.trim().slice(0, 40),
        detail: tipBody.trim(),
      });
      setSubmitting(false);
      if (ok) {
        onGainXp(20);
        onShowToast('✅ 제보가 DB에 바로 접수됐어요! 운영진 승인 후 사이트에 올라갑니다 (+20 XP)');
        setTipBody('');
        return;
      }
    }

    const title = encodeURIComponent(`[팬 제보 · ${tipCategory}] ${tipBody.slice(0, 28)}`);
    const body = encodeURIComponent(
      `### 제보자 닉네임\n${tipNick.trim() || '익명의 두린이'}\n\n### 카테고리\n${tipCategory}\n\n### 제보 내용\n${tipBody}\n`
    );
    window.open(
      `https://github.com/AuroraPark/bears-os/issues/new?title=${title}&body=${body}`,
      '_blank',
      'noopener,noreferrer'
    );
    onGainXp(20);
    onShowToast('✍️ 팬 제보 창을 열었어요! (+20 XP)');
    setTipBody('');
  };

  const togglePack = (name: string) => {
    setPacked((prev) => {
      if (prev.includes(name)) return prev.filter((x) => x !== name);
      onGainXp(5);
      onShowToast(`🎒 "${name}" 직관 가방에 챙김! (+5 XP)`);
      return [...prev, name];
    });
  };

  const tabs: { id: typeof cat; icon: string; label: string }[] = [
    { id: 'seats', icon: 'stadium', label: '자리·줄임말' },
    { id: 'ticket', icon: 'confirmation_number', label: '티켓·취소표' },
    { id: 'photo', icon: 'photo_camera', label: '인증샷·부모님·비' },
    { id: 'shop', icon: 'shopping_bag', label: '다이소·쿠팡템' },
    { id: 'community', icon: 'groups', label: '당근모임·깃헙' },
  ];

  return (
    <section className="space-y-5">
      {/* Compact Header */}
      <div className="varsity-card rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-mono-tech font-bold text-[#FDE047]">
            <MIcon name="menu_book" className="text-base" />
            JAMSIL SURVIVAL CHEAT SHEET
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
            두린이 직관 생존 백과 (글 적고 핵심만!)
          </h2>
          <p className="text-xs text-white/70 mt-1">
            자리 줄임말, 취소표, 인증샷, 부모님 효도 직관, 우천, 다이소·쿠팡템까지 한 방에 끝내기.
          </p>
        </div>
      </div>

      {/* Material-Icon Category Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setCat(t.id)}
            className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition cursor-pointer ${
              cat === t.id
                ? 'bg-[#131230] text-white shadow-sm'
                : 'border border-[#E4DFD5] bg-white text-[#131230]/75 hover:border-[#131230]'
            }`}
          >
            <MIcon name={t.icon} className="text-[17px]" />
            {t.label}
          </button>
        ))}
      </div>

      {/* 1. Seats & Abbreviations (Vertically Centered Table!) */}
      {cat === 'seats' && (
        <div className="editorial-card rounded-3xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E4DFD5] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MIcon name="event_seat" className="text-[#E61E2B]" />
              <h3 className="text-base sm:text-lg font-black text-[#131230]">
                잠실야구장 자리 줄임말 & 추천표
              </h3>
            </div>
            <a
              href="https://seats.hustledoo.kr/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-[#202343] px-3.5 py-1.5 font-mono-tech text-[11px] font-extrabold text-[#FAF8F1] hover:bg-[#E25955] transition"
            >
              🏟️ 101~422 실제 좌석 지도 ↗
            </a>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F7F5F0] border-b border-[#E4DFD5] text-[11px] font-mono-tech font-extrabold text-[#131230]/65">
                  <th className="py-3 px-4 align-middle">줄임말</th>
                  <th className="py-3 px-4 align-middle">정식 명칭</th>
                  <th className="py-3 px-4 align-middle">분위기</th>
                  <th className="py-3 px-4 align-middle">추천 대상</th>
                  <th className="py-3 px-4 align-middle">꿀팁</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECE8DF] text-xs sm:text-sm">
                {SEAT_ABBR_TABLE.map((row) => (
                  <tr key={row.abbr} className="hover:bg-[#F7F5F0]/70 transition">
                    <td className="py-3.5 px-4 align-middle font-black text-[#E61E2B] whitespace-nowrap">
                      {row.abbr}
                    </td>
                    <td className="py-3.5 px-4 align-middle font-bold text-[#131230] whitespace-nowrap">
                      {row.fullName}
                    </td>
                    <td className="py-3.5 px-4 align-middle font-medium text-[#131230]/85 whitespace-nowrap">
                      {row.vibe}
                    </td>
                    <td className="py-3.5 px-4 align-middle text-[#131230]/75">
                      {row.bestFor}
                    </td>
                    <td className="py-3.5 px-4 align-middle text-[#131230]/65 text-xs">
                      {row.shadeTip}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2. Ticketing, Cancellations & Group Booking */}
      {cat === 'ticket' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {TICKETING_TIPS.map((tip) => (
            <div key={tip.title} className="editorial-card rounded-2xl p-5 flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-[#131230] text-white flex items-center justify-center shrink-0">
                <MIcon name={tip.icon} className="text-[22px]" />
              </div>
              <div className="space-y-1">
                <span className="inline-block rounded-md bg-[#E61E2B]/10 px-2 py-0.5 text-[10px] font-mono-tech font-extrabold text-[#E61E2B]">
                  {tip.tag}
                </span>
                <h4 className="text-sm sm:text-base font-black text-[#131230]">{tip.title}</h4>
                <p className="text-xs text-[#131230]/75 leading-relaxed font-medium">{tip.point}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 3. Photo Tips + Parents + Rain + Chant Practice */}
      {cat === 'photo' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {PHOTO_TIPS.map((tip) => (
              <div key={tip.title} className="editorial-card rounded-2xl p-5 flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-[#E61E2B] text-white flex items-center justify-center shrink-0">
                  <MIcon name={tip.icon} className="text-[22px]" />
                </div>
                <div className="space-y-1">
                  <span className="inline-block rounded-md bg-[#F7F5F0] border border-[#E4DFD5] px-2 py-0.5 text-[10px] font-mono-tech font-bold text-[#131230]">
                    📸 {tip.tag}
                  </span>
                  <h4 className="text-sm sm:text-base font-black text-[#131230]">{tip.title}</h4>
                  <p className="text-xs text-[#131230]/75 leading-relaxed font-medium">{tip.point}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {PARENTS_AND_RAIN_TIPS.map((tip) => (
              <div key={tip.title} className="editorial-card rounded-2xl p-5 flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-[#131230] text-white flex items-center justify-center shrink-0">
                  <MIcon name={tip.icon} className="text-[22px]" />
                </div>
                <div className="space-y-1">
                  <span className="inline-block rounded-md bg-[#131230]/10 px-2 py-0.5 text-[10px] font-mono-tech font-extrabold text-[#131230]">
                    {tip.tag}
                  </span>
                  <h4 className="text-sm sm:text-base font-black text-[#131230]">{tip.title}</h4>
                  <p className="text-xs text-[#131230]/75 leading-relaxed font-medium">{tip.point}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Daiso & Coupang Must-Haves (Vertically Centered Interactive Table!) */}
      {cat === 'shop' && (
        <div className="editorial-card rounded-3xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E4DFD5] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MIcon name="shopping_cart" className="text-[#E61E2B]" />
              <h3 className="text-base sm:text-lg font-black text-[#131230]">
                다이소 · 쿠팡 직관 필수 꿀템 체크리스트
              </h3>
            </div>
            <span className="font-mono-tech text-xs font-extrabold text-[#E61E2B]">
              {packed.length} / {SHOPPING_ITEMS.length} 챙김
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F7F5F0] border-b border-[#E4DFD5] text-[11px] font-mono-tech font-extrabold text-[#131230]/65">
                  <th className="py-3 px-4 align-middle text-center w-14">체크</th>
                  <th className="py-3 px-4 align-middle">구매처</th>
                  <th className="py-3 px-4 align-middle">꿀템</th>
                  <th className="py-3 px-4 align-middle">왜 필요함?</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECE8DF] text-xs sm:text-sm">
                {SHOPPING_ITEMS.map((item) => {
                  const isPacked = packed.includes(item.name);
                  return (
                    <tr
                      key={item.name}
                      onClick={() => togglePack(item.name)}
                      className={`cursor-pointer transition ${
                        isPacked ? 'bg-[#131230]/[0.04]' : 'hover:bg-[#F7F5F0]/70'
                      }`}
                    >
                      <td className="py-3.5 px-4 align-middle text-center">
                        <span
                          className={`inline-flex w-6 h-6 rounded-lg items-center justify-center border-2 transition ${
                            isPacked
                              ? 'bg-[#131230] border-[#131230] text-white'
                              : 'border-[#CBD5E1] bg-white text-transparent'
                          }`}
                        >
                          <MIcon name="check" className="text-[16px]" />
                        </span>
                      </td>
                      <td className="py-3.5 px-4 align-middle whitespace-nowrap">
                        <span
                          className={`rounded-md px-2 py-0.5 font-mono-tech text-[11px] font-extrabold ${
                            item.store === '다이소'
                              ? 'bg-[#E61E2B] text-white'
                              : 'bg-[#0284C7] text-white'
                          }`}
                        >
                          {item.store}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 align-middle font-extrabold text-[#131230] whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5">
                          <MIcon name={item.icon} className="text-[18px] text-[#131230]/70" />
                          {item.name}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 align-middle text-[#131230]/75 text-xs">
                        {item.why}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 5. Communities (Danggeun, Naver Cafe) + Open Source GitHub Contribution */}
      {cat === 'community' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {COMMUNITY_LINKS.map((c) => (
              <a
                key={c.name}
                href={c.url}
                target="_blank"
                rel="noreferrer"
                className={`rounded-2xl p-5 flex items-start gap-3.5 transition ${
                  c.highlight
                    ? 'varsity-card hover:brightness-110'
                    : 'editorial-card editorial-card-hover'
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                    c.highlight ? 'bg-[#E61E2B] text-white' : 'bg-[#F7F5F0] text-[#131230]'
                  }`}
                >
                  <MIcon name={c.icon} className="text-[22px]" />
                </div>
                <div className="space-y-1">
                  <span
                    className={`inline-block rounded-md px-2 py-0.5 text-[10px] font-mono-tech font-extrabold ${
                      c.highlight
                        ? 'bg-white/15 text-[#FDE047]'
                        : 'bg-[#131230]/10 text-[#131230]'
                    }`}
                  >
                    {c.badge}
                  </span>
                  <h4
                    className={`text-sm sm:text-base font-black ${
                      c.highlight ? 'text-white' : 'text-[#131230]'
                    }`}
                  >
                    {c.name}
                  </h4>
                  <p
                    className={`text-xs leading-relaxed ${
                      c.highlight ? 'text-white/75' : 'text-[#131230]/70'
                    }`}
                  >
                    {c.desc}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* Non-Developer Fan Tip Submission Form */}
          <form
            onSubmit={handleFanSubmit}
            className="editorial-card rounded-3xl p-5 sm:p-6 space-y-4"
          >
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono-tech font-extrabold text-[#E25955]">
                <MIcon name="edit_note" className="text-base" />
                FAN CONTRIBUTION // 개발 몰라도 제보 OK!
              </div>
              <h4 className="text-lg font-black text-[#202343]">
                숨은 잠실 맛집 · 좌석 꿀팁 · 선수 밈 직접 제보하기 ✍️
              </h4>
              <p className="text-xs text-[#202343]/65">
                코드를 몰라도 괜찮아요! 제보해주시면 운영진 확인 후 제보자 닉네임과 함께 사이트에 반영해드립니다.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(['먹산 맛집', '좌석 꿀팁', '선수 밈'] as const).map((c) => (
                <button
                  type="button"
                  key={c}
                  onClick={() => setTipCategory(c)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition cursor-pointer ${
                    tipCategory === c
                      ? 'bg-[#202343] text-white'
                      : 'bg-[#FAF8F1] border border-[#D7D4C9] text-[#202343]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <input
                type="text"
                value={tipNick}
                onChange={(e) => setTipNick(e.target.value)}
                placeholder="닉네임 (예: 잠실먹산킹)"
                className="rounded-xl border border-[#D7D4C9] bg-[#FAF8F1] px-3.5 py-2.5 text-sm font-medium text-[#202343] focus:border-[#202343] focus:bg-white focus:outline-none"
              />
              <input
                type="text"
                value={tipBody}
                onChange={(e) => setTipBody(e.target.value)}
                placeholder="예: 308블록 6열부터 여름 그늘 완벽합니다!"
                className="sm:col-span-2 rounded-xl border border-[#D7D4C9] bg-[#FAF8F1] px-3.5 py-2.5 text-sm font-medium text-[#202343] focus:border-[#202343] focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="rounded-full bg-[#202343] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-[#FAF8F1] hover:bg-[#E25955] transition cursor-pointer disabled:opacity-50"
            >
              {submitting ? '전송 중...' : '✍️ 제보 바로 보내기 (+20 XP)'}
            </button>

            {approvedTips.length > 0 && (
              <div className="pt-4 border-t border-[#D7D4C9] space-y-2">
                <div className="text-xs font-mono-tech font-extrabold text-[#202343]/60">
                  🎉 최근 승인된 팬 제보 ({approvedTips.length}건)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {approvedTips.map((t) => (
                    <div
                      key={t.id}
                      className="rounded-2xl bg-[#FAF8F1] border border-[#D7D4C9] p-3 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-[#E25955]">{t.category}</span>
                        <span className="text-[#202343]/55 font-bold">제보: {t.nickname}</span>
                      </div>
                      <p className="text-[#202343] font-semibold">{t.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </form>
        </div>
      )}
    </section>
  );
};
