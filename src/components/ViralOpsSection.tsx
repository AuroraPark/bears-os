import React, { useState } from 'react';
import { VIRAL_SCRIPTS } from '../data/bearsData';
import { Copy, Check, Megaphone, Rocket, Send } from 'lucide-react';

interface ViralOpsSectionProps {
  onShowToast: (msg: string) => void;
  onGainXp: (amount: number) => void;
}

export const ViralOpsSection: React.FC<ViralOpsSectionProps> = ({
  onShowToast,
  onGainXp,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [sentPitch, setSentPitch] = useState(false);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      onGainXp(15);
      onShowToast('🔥 바이럴 대본 복사 완료! (+15 XP)');
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      onShowToast('복사에 실패했어요. 직접 드래그해서 복사해주세요!');
    }
  };

  return (
    <section className="space-y-6">
      {/* Mission Briefing Banner */}
      <div className="varsity-card rounded-3xl p-6 sm:p-8 relative overflow-hidden">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E61E2B] px-3 py-1 text-xs font-mono-tech font-bold text-white">
          <Rocket className="w-3.5 h-3.5" />
          OPERATION: REACH DOOSAN MARKETING TEAM
        </div>

        <h2 className="text-2xl sm:text-3xl font-black text-white mt-3">
          쓰레드·릴스·쇼츠 떡상 → 두산 마케팅팀 협업 작전실
        </h2>
        <p className="text-xs sm:text-sm text-white/75 mt-2 max-w-2xl leading-relaxed">
          <strong className="text-white">① 9회말 끝내기 홈런 챌린지 녹화</strong> +{' '}
          <strong className="text-white">② 잠실 LED 전광판 주접 밈 PNG 저장</strong> +{' '}
          <strong className="text-white">③ 두린이 직관 티켓 포스터 공유</strong> 3단 콤보로 알고리즘을 태워
          두산 베어스 마케팅팀 귀에 들어가게 만드는 바이럴 툴킷입니다.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
          <div className="rounded-2xl bg-white/10 border border-white/15 p-4">
            <div className="text-xs font-mono-tech font-bold text-[#FF6B70]">STEP 01 // THREADS</div>
            <div className="text-sm font-extrabold text-white mt-1">"내 전광판/유형" 댓글 배틀</div>
            <p className="text-xs text-white/70 mt-1">
              전광판 PNG나 4:5 티켓 포스터를 올리고 댓글로 먹산 유형 배틀 붙이기.
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 border border-white/15 p-4">
            <div className="text-xs font-mono-tech font-bold text-[#FDE047]">STEP 02 // REELS & SHORTS</div>
            <div className="text-sm font-extrabold text-white mt-1">154km 직구 끝내기 챌린지</div>
            <p className="text-xs text-white/70 mt-1">
              9회말 2아웃 게임 화면 녹화 7초 숏폼 + "이거 칠 수 있는 야구팬?" 어그로 자막.
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 border border-white/15 p-4">
            <div className="text-xs font-mono-tech font-bold text-[#38BDF8]">STEP 03 // COLLAB</div>
            <div className="text-sm font-extrabold text-white mt-1">공식 계정 태그 & 2027 캠페인</div>
            <p className="text-xs text-white/70 mt-1">
              방문자 수(Vercel Analytics)와 공유 반응을 증거로 두산 마케팅팀에 공식 제안!
            </p>
          </div>
        </div>
      </div>

      {/* Copyable Viral Scripts */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Megaphone className="w-5 h-5 text-[#E61E2B]" />
          <h3 className="text-lg sm:text-xl font-black text-[#131230]">
            복사해서 바로 올리는 떡상 대본 3종
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {VIRAL_SCRIPTS.map((sc) => {
            const isCopied = copiedId === sc.id;
            return (
              <div
                key={sc.id}
                className="editorial-card rounded-3xl p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <span className="inline-block rounded-md bg-[#131230] px-2.5 py-1 text-[10px] font-mono-tech font-bold text-white">
                    {sc.platform}
                  </span>
                  <h4 className="text-base font-black text-[#131230]">{sc.title}</h4>
                  <div className="rounded-xl bg-[#E61E2B]/10 border border-[#E61E2B]/25 px-3 py-2 text-xs font-extrabold text-[#E61E2B]">
                    HOOK: {sc.hook}
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-xs text-[#131230]/80 bg-[#F7F5F0] border border-[#E4DFD5] rounded-2xl p-3.5 leading-relaxed font-medium">
                    {sc.body}
                  </pre>
                </div>

                <button
                  onClick={() => handleCopy(sc.id, `${sc.hook}\n\n${sc.body}`)}
                  className={`w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 text-xs font-extrabold transition cursor-pointer ${
                    isCopied
                      ? 'bg-[#E61E2B] text-white'
                      : 'bg-[#131230] text-white hover:bg-[#E61E2B]'
                  }`}
                >
                  {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {isCopied ? '복사 완료!' : '대본 전체 복사하기'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Direct Love Call to Doosan Marketing Team */}
      <div className="pinstripe-bg editorial-card rounded-3xl p-6 sm:p-8 text-center space-y-4">
        <div className="text-xs font-mono-tech font-extrabold text-[#E61E2B]">
          OPEN LETTER TO DOOSAN BEARS MARKETING TEAM
        </div>
        <h3 className="text-xl sm:text-2xl font-black text-[#131230]">
          "두산 베어스 마케팅팀 담당자님, 혹시 이 화면 보고 계신가요?"
        </h3>
        <p className="text-xs sm:text-sm text-[#131230]/75 max-w-xl mx-auto leading-relaxed font-medium">
          비시즌에도 야구 입문자들을 잠실 1루로 끌어들이는 미친 실행력과 팬심, 여기 다 증명해뒀습니다.
          2027 시즌 <strong className="text-[#131230]">두린이 입덕 캠페인 · 먹산 굿즈 · 인터랙티브 웹 이벤트</strong>{' '}
          무엇이든 함께 터뜨릴 준비 완료! (일단 정수빈 선수 재계약 도장부터 부탁드립니다 🙏)
        </p>

        <button
          onClick={() => {
            setSentPitch(true);
            onGainXp(30);
            onShowToast('💌 두산 베어스 마케팅팀을 향한 우주 텔레파시 발사 완료! (+30 XP)');
          }}
          className="inline-flex items-center gap-2 rounded-2xl bg-[#E61E2B] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#131230] active:scale-95 cursor-pointer"
        >
          <Send className="w-4 h-4" />
          {sentPitch ? '텔레파시 발사 완료! (협업 존버 중 🔥)' : '마케팅팀에게 협업 텔레파시 쏘기'}
        </button>
      </div>
    </section>
  );
};
