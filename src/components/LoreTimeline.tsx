import React, { useState } from 'react';
import { TIMELINE_EVENTS, TimelineEvent } from '../data/bearsData';
import { CheckCircle2, Flame, Star, BookOpen } from 'lucide-react';

interface LoreTimelineProps {
  completedIds: string[];
  onCompleteLore: (id: string) => void;
}

const ERA_FILTERS: { id: 'all' | TimelineEvent['era']; label: string }[] = [
  { id: 'all', label: '전체 연대기' },
  { id: 'ob', label: '1982 OB 원년' },
  { id: 'miracle', label: '미라클·화수분' },
  { id: 'dynasty', label: '7년 왕조' },
  { id: 'meme', label: '망곰·7년 밈' },
  { id: 'now', label: '🔥 2025–2026 현재' },
];

export const LoreTimeline: React.FC<LoreTimelineProps> = ({
  completedIds,
  onCompleteLore,
}) => {
  const [filter, setFilter] = useState<'all' | TimelineEvent['era']>('all');

  const filtered =
    filter === 'all'
      ? TIMELINE_EVENTS
      : TIMELINE_EVENTS.filter((e) => e.era === filter);

  const progress = Math.round((completedIds.length / TIMELINE_EVENTS.length) * 100);

  return (
    <section className="space-y-5">
      {/* Header */}
      <div className="varsity-card rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-mono-tech font-bold text-[#FF6B70]">
            <BookOpen className="w-4 h-4" />
            ARCHIVE 1982 — 2026
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
            두산 베어스 고인물 필수 연대기
          </h2>
          <p className="text-xs sm:text-sm text-white/70 mt-1">
            이것만 다 읽고 잠실 가면 최소 10년 차 고인물 취급받습니다. 항목마다 "암기 완료" 누르고 XP 챙기세요!
          </p>
        </div>

        <div className="min-w-[168px] rounded-2xl bg-white/10 border border-white/15 p-3.5">
          <div className="flex justify-between text-xs font-mono-tech">
            <span className="text-white/75">고인물 진도율</span>
            <span className="text-white font-extrabold">{progress}%</span>
          </div>
          <div className="mt-2 h-2 w-full rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full bg-[#E61E2B] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-1.5 text-[11px] text-white/60 font-mono-tech">
            {completedIds.length} / {TIMELINE_EVENTS.length} 사건 암기 완료
          </div>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {ERA_FILTERS.map((item) => (
          <button
            key={item.id}
            onClick={() => setFilter(item.id)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-extrabold transition cursor-pointer ${
              filter === item.id
                ? 'bg-[#131230] text-white'
                : 'border border-[#E4DFD5] bg-white text-[#131230]/75 hover:border-[#131230]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Timeline Cards */}
      <div className="space-y-4">
        {filtered.map((ev) => {
          const done = completedIds.includes(ev.id);
          return (
            <article
              key={ev.id}
              className={`editorial-card rounded-3xl p-5 sm:p-6 transition ${
                ev.isHot
                  ? 'border-[#E61E2B] ring-2 ring-[#E61E2B]/15'
                  : done
                  ? 'border-[#131230]'
                  : ''
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="font-mono-tech text-sm font-black text-white bg-[#131230] px-2.5 py-0.5 rounded-lg">
                    {ev.year}
                  </span>
                  <span
                    className={`font-mono-tech text-[11px] font-bold px-2.5 py-0.5 rounded-lg ${
                      ev.isHot
                        ? 'bg-[#E61E2B] text-white'
                        : 'bg-[#F7F5F0] text-[#131230]/75 border border-[#E4DFD5]'
                    }`}
                  >
                    {ev.badge}
                  </span>
                </div>

                <div className="flex items-center gap-1" title="입문자 필수 암기 지수">
                  <span className="text-[11px] font-mono-tech text-[#131230]/45 mr-1">필수지수</span>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < ev.mustKnowLevel ? 'fill-[#E61E2B] text-[#E61E2B]' : 'text-[#131230]/15'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <h3 className="text-lg sm:text-xl font-black text-[#131230] flex items-center gap-2">
                {ev.isHot && <Flame className="w-5 h-5 text-[#E61E2B] shrink-0" />}
                {ev.title}
              </h3>

              <p className="text-sm text-[#131230]/75 mt-2 leading-relaxed">{ev.summary}</p>

              {/* Die-hard fan comment box */}
              <div className="mt-4 rounded-2xl bg-[#F7F5F0] border border-[#E4DFD5] p-3.5">
                <div className="text-[11px] font-mono-tech font-extrabold text-[#E61E2B] mb-1">
                  💬 고인물 팬의 찐 한줄평
                </div>
                <p className="text-xs sm:text-sm text-[#131230] font-semibold leading-relaxed">
                  "{ev.fanComment}"
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {ev.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="rounded-md bg-[#F7F5F0] border border-[#E4DFD5] px-2 py-0.5 text-[11px] font-mono-tech text-[#131230]/70"
                    >
                      #{kw}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => onCompleteLore(ev.id)}
                  disabled={done}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition cursor-pointer ${
                    done
                      ? 'bg-[#131230]/10 text-[#131230] cursor-default'
                      : 'bg-[#131230] text-white hover:bg-[#E61E2B] active:scale-95'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {done ? '암기 완료 (+20 XP)' : '이거 알았음! (+20 XP)'}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
