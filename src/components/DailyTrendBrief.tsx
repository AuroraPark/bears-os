import React, { useEffect, useState } from 'react';

interface DailyBriefData {
  updatedAt: string;
  vibeSummary: string;
  hotTags: string[];
  headlines: { title: string; source: string; url: string }[];
}

const FALLBACK_BRIEF: DailyBriefData = {
  updatedAt: '2026-12-07 08:30 KST',
  vibeSummary:
    '양의지 종신 두산 확정으로 팬심 대폭발 중! 이제 스토브리그 최대 화두는 정수빈 FA 재계약 도장 타이밍.',
  hotTags: ['#정수빈재계약', '#양의지종신두산', '#김원형매직', '#먹산베어스', '#박준순52번'],
  headlines: [
    {
      title: '양의지 2년 55억 "종신 두산" 선언…팬들 "안방마님 의리 미쳤다"',
      source: '스토브리그 브리핑',
      url: 'https://www.doosanbears.com/',
    },
    {
      title: '2026 페어플레이상 정수빈, 두 번째 FA 잔류 협상 총력전',
      source: '두산 동향 에이전트',
      url: 'https://www.doosanbears.com/',
    },
    {
      title: '조성환 퓨처스 감독 컴백 & 화수분 2.0(안재석·박준순) 2027 기대감 UP',
      source: '두산 동향 에이전트',
      url: 'https://www.doosanbears.com/',
    },
  ],
};

export const DailyTrendBrief: React.FC = () => {
  const [brief, setBrief] = useState<DailyBriefData>(FALLBACK_BRIEF);

  useEffect(() => {
    fetch('/daily-brief.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((data: DailyBriefData | null) => {
        if (data && data.headlines?.length) setBrief(data);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="editorial-card rounded-3xl p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="material-symbols-rounded text-[#E61E2B]">smart_toy</span>
          <h3 className="text-base sm:text-lg font-black text-[#131230]">
            오늘의 두산 동향 브리핑 (자동 에이전트)
          </h3>
        </div>
        <span className="font-mono-tech text-[11px] font-bold text-[#131230]/50">
          DAILY BOT · {brief.updatedAt}
        </span>
      </div>

      <p className="text-xs sm:text-sm font-semibold text-[#131230]/85 bg-[#F7F5F0] border border-[#E4DFD5] rounded-2xl px-4 py-3 leading-relaxed">
        🤖 {brief.vibeSummary}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {brief.hotTags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-[#131230] px-2.5 py-0.5 font-mono-tech text-[11px] font-bold text-white"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="divide-y divide-[#ECE8DF]">
        {brief.headlines.map((item, idx) => (
          <a
            key={idx}
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="py-2.5 flex items-center justify-between gap-3 group"
          >
            <span className="text-xs sm:text-sm font-bold text-[#131230] group-hover:text-[#E61E2B] transition">
              {item.title}
            </span>
            <span className="shrink-0 font-mono-tech text-[10px] font-bold text-[#131230]/45">
              {item.source} ↗
            </span>
          </a>
        ))}
      </div>
    </div>
  );
};
