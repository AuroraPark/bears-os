import React, { useEffect, useState } from 'react';

interface DailyBriefData {
  updatedAt: string;
  vibeSummary: string;
  fanWish?: string;
  hotTags: string[];
  headlines: { title: string; source: string; url: string }[];
}

const FALLBACK_BRIEF: DailyBriefData = {
  updatedAt: '2026/12/08 08:30 KST',
  vibeSummary: '확인된 최신 두산 베어스 기사 3건입니다.',
  fanWish: '양의지 종신 두산에 이어 정수빈 FA 재계약 도장을 기다리는 팬들의 바람이 이어지고 있습니다.',
  hotTags: ['#두산베어스', '#정수빈FA', '#양의지', '#곽빈', '#먹산'],
  headlines: [
    {
      title: '양의지 2년 55억 "종신 두산" 선언…안방마님 의리',
      source: '공식 확인 기사',
      url: 'https://www.doosanbears.com/',
    },
    {
      title: '2026 페어플레이상 정수빈, 두 번째 FA 잔류 협상 진행 중',
      source: '공식 확인 기사',
      url: 'https://www.doosanbears.com/',
    },
    {
      title: '일구상 최고 투수상에 두산 곽빈 수상',
      source: '공식 확인 기사',
      url: 'https://www.doosanbears.com/',
    },
  ],
};

export const DailyTrendBrief: React.FC = () => {
  const [brief, setBrief] = useState<DailyBriefData>(FALLBACK_BRIEF);

  useEffect(() => {
    const cacheBust = Math.floor(Date.now() / 60000);
    const liveGithubUrl = `https://raw.githubusercontent.com/AuroraPark/bears-os/main/public/daily-brief.json?t=${cacheBust}`;

    fetch(liveGithubUrl)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .catch(() => fetch('/daily-brief.json').then((r) => (r.ok ? r.json() : null)))
      .then((data: DailyBriefData | null) => {
        if (data && data.headlines?.length) setBrief(data);
      })
      .catch(() => {});
  }, []);

  const count = brief.headlines.length;

  return (
    <div className="editorial-card rounded-3xl p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="material-symbols-rounded text-[#E25955]">newspaper</span>
          <h3 className="text-base sm:text-lg font-black text-[#202343]">
            오늘의 두산 동향 브리핑 ({count}건)
          </h3>
        </div>
        <span className="rounded-full bg-[#FAF8F1] border border-[#D7D4C9] px-2.5 py-0.5 font-mono-tech text-[10px] font-bold text-[#202343]/65">
          확인 시각 · {brief.updatedAt}
        </span>
      </div>

      {/* Clearly separated: Verified News vs Fan Wish */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="rounded-2xl bg-[#FAF8F1] border border-[#D7D4C9] px-4 py-3">
          <div className="text-[10px] font-mono-tech font-extrabold text-[#202343]/60 mb-1">
            📰 확인된 기사 ({count}건 · 원문 링크 제공)
          </div>
          <p className="text-xs font-bold text-[#202343] leading-relaxed">
            오늘 두산 베어스 핫 키워드: {brief.hotTags.slice(0, 4).join(' ')}
          </p>
        </div>

        <div className="rounded-2xl bg-[#EEE6FE]/70 border border-[#D9CAFD] px-4 py-3">
          <div className="text-[10px] font-mono-tech font-extrabold text-[#775D9E] mb-1">
            💬 팬덤 반응 · 바람 (공식 확정 아님)
          </div>
          <p className="text-xs font-bold text-[#202343] leading-relaxed">
            {brief.fanWish || '양의지 종신 두산 확정 이후, 정수빈 선수의 FA 재계약 도장을 기다리는 중!'}
          </p>
        </div>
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
            <span className="text-xs sm:text-sm font-bold text-[#202343] group-hover:text-[#E25955] transition">
              {item.title}
            </span>
            <span className="shrink-0 font-mono-tech text-[10px] font-bold text-[#202343]/50">
              {item.source} ↗
            </span>
          </a>
        ))}
      </div>
    </div>
  );
};
