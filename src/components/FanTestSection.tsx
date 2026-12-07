import React, { useState, useEffect } from 'react';
import { QUIZ_QUESTIONS, PERSONAS, PersonaId, PersonaResult } from '../data/bearsData';
import { generateShareCardDataUrl } from '../utils/shareCardCanvas';
import { Download, Copy, RotateCcw, Sparkles, Check, Share2 } from 'lucide-react';

interface FanTestSectionProps {
  prayCount: number;
  onFinishTest: (persona: PersonaResult) => void;
  onShowToast: (msg: string) => void;
}

export const FanTestSection: React.FC<FanTestSectionProps> = ({
  prayCount,
  onFinishTest,
  onShowToast,
}) => {
  const [step, setStep] = useState<'intro' | 'quiz' | 'result'>('intro');
  const [nickname, setNickname] = useState('');
  const [qIdx, setQIdx] = useState(0);
  const [scores, setScores] = useState<Record<PersonaId, number>>({
    meoksan: 0,
    subin_pray: 0,
    miracle_dopamine: 0,
    manggom_newbie: 0,
    ob_fossil: 0,
    tenth_batter: 0,
  });
  const [result, setResult] = useState<PersonaResult | null>(null);
  const [cardUrl, setCardUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (step === 'result' && result) {
      const url = generateShareCardDataUrl(result, nickname, prayCount);
      setCardUrl(url);
    }
  }, [step, result, nickname, prayCount]);

  const handleSelectOption = (optionScores: Record<PersonaId, number>) => {
    const nextScores = { ...scores };
    (Object.keys(optionScores) as PersonaId[]).forEach((k) => {
      nextScores[k] += optionScores[k];
    });
    setScores(nextScores);

    if (qIdx + 1 < QUIZ_QUESTIONS.length) {
      setQIdx(qIdx + 1);
    } else {
      let best: PersonaId = 'meoksan';
      let maxVal = -1;
      (Object.keys(nextScores) as PersonaId[]).forEach((k) => {
        if (nextScores[k] > maxVal) {
          maxVal = nextScores[k];
          best = k;
        }
      });
      const persona = PERSONAS[best];
      setResult(persona);
      setStep('result');
      onFinishTest(persona);
    }
  };

  const resetTest = () => {
    setStep('intro');
    setQIdx(0);
    setScores({
      meoksan: 0,
      subin_pray: 0,
      miracle_dopamine: 0,
      manggom_newbie: 0,
      ob_fossil: 0,
      tenth_batter: 0,
    });
    setResult(null);
    setCardUrl('');
  };

  const handleDownloadCard = () => {
    if (!cardUrl || !result) return;
    const link = document.createElement('a');
    link.download = `BEARS_OS_${result.id}.png`;
    link.href = cardUrl;
    link.click();
    onShowToast('🔥 4:5 잠실 티켓 포스터 PNG 저장 완료!');
  };

  const handleCopyThreads = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.threadsCopy);
      setCopied(true);
      onShowToast('📋 쓰레드/릴스 주접 텍스트 복사 완료!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onShowToast('클립보드 복사에 실패했어요. 직접 선택해서 복사해주세요!');
    }
  };

  if (step === 'intro') {
    return (
      <section className="pinstripe-bg editorial-card rounded-3xl p-6 sm:p-10 text-center space-y-6 relative overflow-hidden">
        <div className="baseball-seam-bar absolute top-0 left-0 right-0 h-1.5" />

        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#131230] px-3.5 py-1 text-xs font-mono-tech font-bold text-white">
          <Sparkles className="w-3.5 h-3.5 text-[#FF6B70]" />
          JAMSIL FAN ID GENERATOR // 6 QUESTIONS
        </div>

        <h2 className="text-2xl sm:text-4xl font-black text-[#131230] leading-tight">
          내가 잠실 1루에 가면
          <br />
          <span className="text-[#E61E2B]">어떤 두산 팬</span>일까?
        </h2>

        <p className="text-sm text-[#131230]/70 max-w-md mx-auto leading-relaxed">
          야알못도 OK, 20년 차 고인물도 OK! 6문제만 찍으면 내 두산 팬 유형 + 추천 좌석 + 먹산 소울푸드가 담긴{' '}
          <strong className="text-[#131230]">잠실 직관 티켓 스타일 4:5 포스터(PNG)</strong>를 즉시 뽑아드립니다.
        </p>

        <div className="max-w-xs mx-auto space-y-2 text-left">
          <label className="text-xs font-mono-tech font-bold text-[#131230]/60 block">
            포스터에 박힐 닉네임 (선택)
          </label>
          <input
            type="text"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            maxLength={14}
            placeholder="예: 잠실먹산킹, 수빈아남아줘"
            className="w-full rounded-2xl border-2 border-[#E4DFD5] bg-white px-4 py-3 text-sm font-semibold text-[#131230] placeholder:text-[#131230]/35 focus:border-[#131230] focus:outline-none"
          />
        </div>

        <button
          onClick={() => setStep('quiz')}
          className="inline-flex items-center gap-2 rounded-2xl bg-[#131230] px-8 py-4 text-base font-black text-white shadow-lg transition hover:bg-[#E61E2B] active:scale-95 cursor-pointer"
        >
          입덕 유형 테스트 시작하기 (+50 XP)
        </button>
      </section>
    );
  }

  if (step === 'quiz') {
    const q = QUIZ_QUESTIONS[qIdx];
    const progress = ((qIdx + 1) / QUIZ_QUESTIONS.length) * 100;

    return (
      <section className="editorial-card rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono-tech">
            <span className="text-[#E61E2B] font-extrabold">{q.tag}</span>
            <span className="text-[#131230]/55 font-bold">
              {qIdx + 1} / {QUIZ_QUESTIONS.length}
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-[#ECE8DF] overflow-hidden">
            <div
              className="h-full bg-[#131230] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <h3 className="text-xl sm:text-2xl font-black text-[#131230] leading-snug">
          {q.question}
        </h3>

        <div className="space-y-3">
          {q.options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => handleSelectOption(opt.scores)}
              className="w-full text-left rounded-2xl border-2 border-[#E4DFD5] bg-[#F7F5F0]/70 p-4 transition hover:border-[#131230] hover:bg-white active:scale-[0.98] cursor-pointer group"
            >
              <div className="text-sm sm:text-base font-extrabold text-[#131230] group-hover:text-[#E61E2B] transition">
                {opt.label}
              </div>
              <div className="text-xs text-[#131230]/60 mt-1 font-medium">{opt.sub}</div>
            </button>
          ))}
        </div>
      </section>
    );
  }

  if (!result) return null;

  return (
    <section className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Generated Poster Card Preview */}
        <div className="lg:col-span-6 editorial-card rounded-3xl p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono-tech font-extrabold text-[#131230]">
              TICKET POSTER // 1080×1350 (4:5)
            </span>
            <span className="text-[11px] font-medium text-[#131230]/55">쓰레드·인스타 최적화</span>
          </div>

          {cardUrl ? (
            <img
              src={cardUrl}
              alt="두산 팬 유형 공유 카드"
              className="w-full rounded-2xl border border-[#E4DFD5] shadow-md"
            />
          ) : (
            <div className="aspect-[4/5] w-full rounded-2xl bg-[#F7F5F0] animate-pulse" />
          )}

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <button
              onClick={handleDownloadCard}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#131230] py-3.5 text-xs sm:text-sm font-extrabold text-white transition hover:bg-[#E61E2B] active:scale-95 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              PNG 포스터 저장
            </button>

            <button
              onClick={handleCopyThreads}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#E61E2B] py-3.5 text-xs sm:text-sm font-extrabold text-white transition hover:brightness-110 active:scale-95 cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? '복사 완료!' : '쓰레드 글 복사'}
            </button>
          </div>
        </div>

        {/* Result Details & Viral Copy */}
        <div className="lg:col-span-6 space-y-4">
          <div className="editorial-card rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-[#F7F5F0] flex items-center justify-center text-3xl border border-[#E4DFD5]">
                {result.emoji}
              </div>
              <div>
                <div className="text-xs font-mono-tech font-extrabold text-[#E61E2B]">
                  {result.code}
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-[#131230]">{result.title}</h3>
              </div>
            </div>

            <p className="text-sm text-[#131230]/80 leading-relaxed font-medium">
              {result.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="rounded-2xl bg-[#F7F5F0] border border-[#E4DFD5] p-3.5">
                <div className="text-[11px] font-mono-tech font-bold text-[#131230]/55">
                  🏟️ 잠실 추천 좌석
                </div>
                <div className="text-xs sm:text-sm font-extrabold text-[#131230] mt-1">
                  {result.recommendedSeat}
                </div>
              </div>
              <div className="rounded-2xl bg-[#F7F5F0] border border-[#E4DFD5] p-3.5">
                <div className="text-[11px] font-mono-tech font-bold text-[#131230]/55">
                  🍗 먹산 소울 푸드
                </div>
                <div className="text-xs sm:text-sm font-extrabold text-[#E61E2B] mt-1">
                  {result.soulFood}
                </div>
              </div>
            </div>
          </div>

          <div className="editorial-card rounded-3xl p-5 space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-mono-tech font-extrabold text-[#131230]">
              <Share2 className="w-3.5 h-3.5 text-[#E61E2B]" />
              자동 생성된 쓰레드/스토리 주접 문구
            </div>
            <div className="rounded-2xl bg-[#F7F5F0] border border-[#E4DFD5] p-4 text-xs sm:text-sm text-[#131230]/85 leading-relaxed font-medium">
              {result.threadsCopy}
            </div>
            <button
              onClick={resetTest}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#E4DFD5] bg-white py-2.5 text-xs font-extrabold text-[#131230] hover:border-[#131230] transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              다른 닉네임으로 다시 테스트하기
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
