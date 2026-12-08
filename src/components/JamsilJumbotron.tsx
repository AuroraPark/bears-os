import React, { useState, useRef, useEffect } from 'react';
import { Download, Sparkles, Tv, Share2, Check } from 'lucide-react';

interface JamsilJumbotronProps {
  onGainXp: (amount: number) => void;
  onShowToast: (msg: string) => void;
  onJumpTest?: () => void;
}

const PRESETS = [
  {
    label: '🍗 먹산 초대장',
    topTag: 'MEOKSAN INVITE // 1F',
    line1: '잠실 1루 같이 가자',
    line2: '깻잎닭강정은 내가 쏜다 🍗',
    theme: '#FDE047',
  },
  {
    label: '🙏 정수빈 재계약 호소',
    topTag: 'STOVE LEAGUE // NO.31',
    line1: '수빈아 어디 가지 마',
    line2: '종신 두산 도장 쾅!! 🐻',
    theme: '#E61E2B',
  },
  {
    label: '🏢 야근 탈출 선언',
    topTag: 'BREAKOUT // 18:30',
    line1: '과장님 죄송합니다',
    line2: '저 지금 잠실 1루입니다',
    theme: '#38BDF8',
  },
  {
    label: '🏆 2027 V7 우승 선언',
    topTag: 'MIRACLE // 2027 V7',
    line1: '2027 한국시리즈 우승',
    line2: '어차피 최강두산 V7 🐻🏆',
    theme: '#FB7185',
  },
];

export const JamsilJumbotron: React.FC<JamsilJumbotronProps> = ({
  onGainXp,
  onShowToast,
  onJumpTest,
}) => {
  const [line1, setLine1] = useState(PRESETS[0].line1);
  const [line2, setLine2] = useState(PRESETS[0].line2);
  const [topTag, setTopTag] = useState(PRESETS[0].topTag);
  const [accent, setAccent] = useState(PRESETS[0].theme);
  const [sender, setSender] = useState('잠실 1루 먹산 대장');
  const [invitedBy, setInvitedBy] = useState<string | null>(null);
  const [copiedInvite, setCopiedInvite] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Read incoming Meoksan invite parameters from URL (?from=...&l1=...&l2=...)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const from = params.get('from');
    const q1 = params.get('l1');
    const q2 = params.get('l2');
    if (from || q1 || q2) {
      if (from) {
        setInvitedBy(from);
        setSender(from);
      }
      if (q1) setLine1(q1);
      if (q2) setLine2(q2);
      setTopTag('MEOKSAN INVITE // ARRIVED');
    }
  }, []);

  const applyPreset = (p: (typeof PRESETS)[number]) => {
    setTopTag(p.topTag);
    setLine1(p.line1);
    setLine2(p.line2);
    setAccent(p.theme);
  };

  const handleCopyInviteLink = async () => {
    const params = new URLSearchParams({
      from: sender.trim() || '잠실 1루 친구',
      l1: line1.trim() || '잠실 1루 같이 가자',
      l2: line2.trim() || '깻잎닭강정은 내가 쏜다 🍗',
    });
    const inviteUrl = `https://hustledoo.kr/?${params.toString()}`;
    const shareMsg = `💌 [${sender.trim() || '두산 팬'}] 님이 잠실 1루 먹산 초대장을 보냈어요!\n"${line1} / ${line2}"\n👉 ${inviteUrl}`;

    try {
      await navigator.clipboard.writeText(shareMsg);
      setCopiedInvite(true);
      onGainXp(20);
      onShowToast('💌 먹산 초대장 링크 복사 완료! 카톡/쓰레드에 바로 던지세요 (+20 XP)');
      setTimeout(() => setCopiedInvite(false), 2500);
    } catch {
      onShowToast('복사에 실패했어요. 브라우저 권한을 확인해주세요!');
    }
  };

  const downloadJumbotronPng = () => {
    const canvas = canvasRef.current || document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#0B0E1D';
    ctx.fillRect(0, 0, 1200, 800);

    ctx.fillStyle = '#131230';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 8;
    ctx.fillRect(70, 90, 1060, 590);
    ctx.strokeRect(70, 90, 1060, 590);

    ctx.fillStyle = '#090C18';
    ctx.fillRect(104, 124, 992, 522);

    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    for (let x = 114; x < 1090; x += 14) {
      for (let y = 134; y < 640; y += 14) {
        ctx.fillRect(x, y, 2, 2);
      }
    }

    ctx.fillStyle = accent;
    ctx.fillRect(104, 124, 992, 58);
    ctx.fillStyle = '#131230';
    ctx.font = '900 24px "JetBrains Mono", monospace';
    ctx.fillText(`JAMSIL STADIUM LIVE // ${topTag}`, 136, 161);

    ctx.textAlign = 'right';
    ctx.fillText('BOT 9TH · 2 OUT', 1064, 161);
    ctx.textAlign = 'left';

    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 72px Pretendard, sans-serif';
    ctx.fillText(line1 || '최강두산', 600, 345);

    ctx.fillStyle = accent;
    ctx.font = '900 68px Pretendard, sans-serif';
    ctx.fillText(line2 || 'V7 가보자고!!', 600, 455);

    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fillRect(136, 535, 928, 72);
    ctx.fillStyle = '#E2E8F0';
    ctx.font = '700 26px Pretendard, sans-serif';
    ctx.fillText(`FROM. ${sender || '잠실 10번 타자'}   |   HUSTLEDOO.KR`, 600, 580);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillText('DOOSAN BEARS FAN-MADE JUMBOTRON // EST. 1982 SEOUL JAMSIL 🐻', 600, 742);
    ctx.textAlign = 'left';

    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = 'JAMSIL_JUMBOTRON_BEARS.png';
    a.click();

    onGainXp(25);
    onShowToast('🏟️ 잠실 전광판 PNG 저장 완료! (+25 XP)');
  };

  return (
    <div id="jumbotron-studio" className="editorial-card rounded-3xl p-5 sm:p-6 space-y-5">
      {/* Incoming Friend Invite Arrival Banner */}
      {invitedBy && (
        <div className="rounded-2xl bg-[#F7EC9A] border border-[#202343]/15 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-xs font-mono-tech font-extrabold text-[#202343]/70">
              💌 잠실 1루 먹산 초대장 도착!
            </div>
            <div className="text-base font-black text-[#202343] mt-0.5">
              {invitedBy} 님이 당신을 잠실 1루 직관에 초대했어요 🍗⚾️
            </div>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <a
              href="https://seats.hustledoo.kr/"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[#202343] px-4 py-2 text-xs font-extrabold text-[#FAF8F1]"
            >
              🏟️ 같이 갈 좌석 보기 ↗
            </a>
            {onJumpTest && (
              <button
                onClick={onJumpTest}
                className="rounded-full bg-[#FFFDF8] border border-[#202343]/25 px-4 py-2 text-xs font-extrabold text-[#202343] cursor-pointer"
              >
                🎫 내 입단 티켓 뽑기
              </button>
            )}
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-mono-tech font-extrabold text-[#E25955]">
            <Tv className="w-4 h-4" />
            STEP 1–2–3 // 전광판 → 공유 → 먹산 초대장
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-[#202343] mt-0.5">
            잠실 전광판 한 장 만들고 친구 꼬시기 🏟️
          </h3>
        </div>
        <span className="rounded-full bg-[#EEE6FE] px-3 py-1 text-[11px] font-extrabold text-[#202343]">
          카톡·쓰레드 초대 링크 자동 생성
        </span>
      </div>

      {/* Preset Chips */}
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            onClick={() => applyPreset(p)}
            className="rounded-full border border-[#D7D4C9] bg-[#FAF8F1] px-3.5 py-1.5 text-xs font-bold text-[#202343] hover:bg-[#202343] hover:text-white transition cursor-pointer"
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* High-Contrast Stadium Jumbotron Screen */}
      <div className="rounded-2xl border-4 border-[#202343] bg-[#0B0E1D] overflow-hidden shadow-xl">
        <div
          className="px-4 py-2 flex items-center justify-between font-mono-tech text-[11px] font-black text-[#202343]"
          style={{ backgroundColor: accent }}
        >
          <span>JAMSIL LIVE // {topTag}</span>
          <span>BOT 9TH · 2 OUT</span>
        </div>

        <div
          className="px-5 py-8 sm:py-10 text-center space-y-2"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px)',
            backgroundSize: '8px 8px',
          }}
        >
          <div className="text-2xl sm:text-4xl font-black text-white tracking-tight break-keep">
            {line1 || '첫 번째 줄을 입력하세요'}
          </div>
          <div
            className="text-xl sm:text-3xl font-black tracking-tight break-keep"
            style={{ color: accent }}
          >
            {line2 || '두 번째 줄을 입력하세요'}
          </div>

          <div className="pt-4">
            <span className="inline-block rounded-lg bg-white/10 border border-white/15 px-3 py-1 font-mono-tech text-[11px] text-white/85">
              FROM. {sender || '잠실 10번 타자'} · HUSTLEDOO.KR
            </span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input
          type="text"
          value={line1}
          onChange={(e) => setLine1(e.target.value)}
          maxLength={18}
          placeholder="전광판 첫째 줄"
          className="rounded-xl border border-[#D7D4C9] bg-[#FAF8F1] px-3.5 py-2.5 text-sm font-medium text-[#202343] focus:border-[#202343] focus:bg-white focus:outline-none"
        />
        <input
          type="text"
          value={line2}
          onChange={(e) => setLine2(e.target.value)}
          maxLength={18}
          placeholder="전광판 둘째 줄"
          className="rounded-xl border border-[#D7D4C9] bg-[#FAF8F1] px-3.5 py-2.5 text-sm font-medium text-[#202343] focus:border-[#202343] focus:bg-white focus:outline-none"
        />
        <input
          type="text"
          value={sender}
          onChange={(e) => setSender(e.target.value)}
          maxLength={16}
          placeholder="보내는 사람 닉네임"
          className="rounded-xl border border-[#D7D4C9] bg-[#FAF8F1] px-3.5 py-2.5 text-sm font-medium text-[#202343] focus:border-[#202343] focus:bg-white focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono-tech font-bold text-[#202343]/55">LED 컬러:</span>
          {['#FDE047', '#E61E2B', '#38BDF8', '#FB7185', '#FFFFFF'].map((c) => (
            <button
              key={c}
              onClick={() => setAccent(c)}
              style={{ backgroundColor: c }}
              className={`w-6 h-6 rounded-full border border-[#202343]/25 cursor-pointer transition ${
                accent === c ? 'ring-2 ring-[#202343] scale-110' : 'opacity-80 hover:opacity-100'
              }`}
            />
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={handleCopyInviteLink}
            className="inline-flex items-center gap-2 rounded-full bg-[#FFB2A8] px-5 py-3 text-xs sm:text-sm font-extrabold text-[#202343] hover:bg-[#FFCCBA] active:scale-95 transition cursor-pointer"
          >
            {copiedInvite ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
            {copiedInvite ? '초대장 복사 완료!' : '💌 먹산 초대장 링크 복사'}
          </button>

          <button
            onClick={downloadJumbotronPng}
            className="inline-flex items-center gap-2 rounded-full bg-[#202343] px-5 py-3 text-xs sm:text-sm font-extrabold text-white hover:bg-[#323766] active:scale-95 transition cursor-pointer"
          >
            <Download className="w-4 h-4" />
            PNG 저장
          </button>
        </div>
      </div>

      <canvas ref={canvasRef} className="hidden" />
      <div className="flex items-center gap-1.5 text-[11px] text-[#202343]/55 font-medium">
        <Sparkles className="w-3.5 h-3.5 text-[#E25955]" />
        초대장 링크를 친구에게 보내면, 친구 화면에 내 전광판과 함께 "잠실 1루 먹산 초대장"이 바로 뜹니다!
      </div>
    </div>
  );
};
