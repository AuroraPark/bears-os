import React, { useState } from 'react';

interface QuizItem {
  question: string;
  choices: string[];
  answerIndex: number;
  explanation: string;
  tag: string;
}

const DAILY_QUIZ_POOL: QuizItem[] = [
  {
    tag: '잠실 직관',
    question: '잠실야구장에서 두산 베어스 홈 경기 응원단상이 있는 오렌지석(응원석) 블록은?',
    choices: ['101~104블록', '205~208블록', '301~304블록', '405~408블록'],
    answerIndex: 1,
    explanation: '1루 2층 205~208블록이 바로 두산 응원단상 정면 오렌지석(오석)입니다!',
  },
  {
    tag: '두산 레전드',
    question: '1982년 프로야구 원년 한국시리즈 우승을 차지한 두산 베어스의 전신 팀 이름은?',
    choices: ['OB 베어스', 'MBC 청룡', '삼미 슈퍼스타즈', '해태 타이거즈'],
    answerIndex: 0,
    explanation: '1982년 원년 챔피언 OB 베어스! 박철순의 22연승과 함께 한국 프로야구 역사를 열었습니다.',
  },
  {
    tag: '먹산 상식',
    question: '잠실야구장 중앙 외야 펜스까지의 공식 거리는 몇 미터일까요?',
    choices: ['115m', '120m', '125m', '130m'],
    answerIndex: 2,
    explanation: '잠실야구장은 좌우 100m, 중앙 125m로 국내에서 가장 넓은 투수 친화 구장입니다!',
  },
  {
    tag: '응원가',
    question: '잠실 아이돌 NO.31 정수빈 선수의 대표적인 별명이 아닌 것은?',
    choices: ['잠실 아이돌', '수비 요정', '가을 수빈', '잠실 거포 4번타자'],
    answerIndex: 3,
    explanation: '정수빈은 미친 외야 수비와 가을야구 활약으로 잠실 아이돌·가을 수빈으로 불립니다!',
  },
  {
    tag: '직관 꿀팁',
    question: '한여름 오후 5시 잠실 경기에서 햇볕을 피하고 가장 빨리 그늘이 드는 구역은?',
    choices: ['3루 1층 앞열', '1루 3층 네이비석 상단', '외야 그린석 정중앙', '3루 익사이팅존'],
    answerIndex: 1,
    explanation: '1루 측, 특히 3층 네이비석(301~317)은 지붕과 해 방향 덕분에 여름에 가장 빨리 그늘이 듭니다!',
  },
  {
    tag: '2026 로스터',
    question: '2024 KBO 신인왕 출신이자 두산의 뒷문을 지키는 광속구 마무리 투수 김택연의 등번호는?',
    choices: ['19번', '31번', '53번', '63번'],
    answerIndex: 3,
    explanation: 'NO.63 김택연! 덕아웃 3D 곰돌이 스튜디오에서도 #63 스페셜 에디션을 꾸며볼 수 있어요.',
  },
  {
    tag: '왕조 기록',
    question: '두산 베어스가 KBO 사상 최초로 기록한 연속 한국시리즈 진출 횟수는?',
    choices: ['3년 연속', '5년 연속', '7년 연속', '9년 연속'],
    answerIndex: 2,
    explanation: '2015년부터 2021년까지 무려 7년 연속 한국시리즈 진출이라는 전무후무한 대기록을 세웠습니다!',
  },
  {
    tag: '티켓팅',
    question: '잠실야구장 좌석 줄임말 중 "테석 · 블석 · 오석 · 네석"에서 "네석"이 뜻하는 구역은?',
    choices: ['네모 테이블석', '3층 네이비석', '내야 익사이팅석', '네트워크 VIP석'],
    answerIndex: 1,
    explanation: '네석 = 3층 네이비석(301~334블록)! 시야가 탁 트이고 가성비가 좋아 직관러 최애 구역입니다.',
  },
];

function getKstDateKey(): string {
  const now = new Date(Date.now() + 9 * 60 * 60 * 1000);
  return now.toISOString().slice(0, 10);
}

function getTodayQuizIndex(dateKey: string): number {
  const days = Math.floor(new Date(`${dateKey}T00:00:00Z`).getTime() / 86400000);
  return Math.abs(days) % DAILY_QUIZ_POOL.length;
}

interface DailyDoosanQuizProps {
  onGainXp: (amount: number) => void;
  onShowToast: (msg: string) => void;
}

export const DailyDoosanQuiz: React.FC<DailyDoosanQuizProps> = ({
  onGainXp,
  onShowToast,
}) => {
  const dateKey = getKstDateKey();
  const quiz = DAILY_QUIZ_POOL[getTodayQuizIndex(dateKey)];
  const storageKey = `bears_daily_quiz_${dateKey}`;

  const [picked, setPicked] = useState<number | null>(() => {
    const saved = localStorage.getItem(storageKey);
    return saved !== null ? Number(saved) : null;
  });

  const answered = picked !== null;
  const isCorrect = picked === quiz.answerIndex;

  const handlePick = (idx: number) => {
    if (answered) return;
    setPicked(idx);
    localStorage.setItem(storageKey, String(idx));
    if (idx === quiz.answerIndex) {
      onGainXp(25);
      onShowToast('🎯 오늘의 두산 퀴즈 정답! (+25 XP)');
    } else {
      onGainXp(5);
      onShowToast('🐻 아쉽지만 도전 완료! (+5 XP)');
    }
  };

  const handleShareResult = async () => {
    const text = `[허슬두 오늘의 퀴즈 ${dateKey}]\n${isCorrect ? '🎯 한 번에 정답!' : '🐻 아쉽게 오답!'}\nQ. ${quiz.question}\n👉 https://hustledoo.kr`;
    try {
      await navigator.clipboard.writeText(text);
      onShowToast('📋 오늘의 퀴즈 결과 복사 완료! 쓰레드/단톡방에 붙여넣어 보세요');
    } catch {
      onShowToast('복사에 실패했어요. 직접 공유해 주세요!');
    }
  };

  return (
    <section className="editorial-card rounded-3xl p-6 sm:p-7 space-y-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-[#F7EC9A] px-3 py-1 font-mono-tech text-[10px] font-black text-[#202343]">
            DAILY QUIZ · {dateKey}
          </span>
          <span className="rounded-full bg-[#EEE6FE] px-2.5 py-0.5 text-[11px] font-extrabold text-[#202343]">
            #{quiz.tag}
          </span>
        </div>
        <span className="text-[11px] font-bold text-[#202343]/55">매일 자정 새 문제 갱신</span>
      </div>

      <h2 className="text-lg sm:text-2xl font-black text-[#202343] leading-snug">
        🧠 오늘의 두산 1문제: {quiz.question}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {quiz.choices.map((choice, idx) => {
          const isAns = idx === quiz.answerIndex;
          const isPicked = idx === picked;
          let cls =
            'bg-[#FAF8F1] border-[#D7D4C9] text-[#202343] hover:border-[#202343] hover:bg-white';
          if (answered) {
            if (isAns) cls = 'bg-[#DCFCE7] border-[#16A34A] text-[#14532D]';
            else if (isPicked) cls = 'bg-[#FEE2E2] border-[#DC2626] text-[#991B1B]';
            else cls = 'bg-[#FAF8F1]/60 border-[#D7D4C9]/60 text-[#202343]/45';
          }

          return (
            <button
              key={choice}
              type="button"
              disabled={answered}
              onClick={() => handlePick(idx)}
              className={`rounded-2xl border-2 px-4 py-3 text-left text-xs sm:text-sm font-extrabold transition flex items-center justify-between gap-2 ${
                answered ? 'cursor-default' : 'cursor-pointer active:scale-[0.98]'
              } ${cls}`}
            >
              <span>
                <span className="font-mono-tech mr-2 opacity-60">{idx + 1}.</span>
                {choice}
              </span>
              {answered && isAns && <span>✅</span>}
              {answered && isPicked && !isAns && <span>❌</span>}
            </button>
          );
        })}
      </div>

      {answered && (
        <div className="rounded-2xl bg-[#FAF8F1] border border-[#D7D4C9] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="text-xs font-black text-[#202343]">
              {isCorrect ? '🎉 정답입니다! 역시 찐 두산 팬!' : '💡 아쉽지만 내일 다시 도전!'}
            </div>
            <p className="text-xs text-[#202343]/75 leading-relaxed">{quiz.explanation}</p>
          </div>
          <button
            type="button"
            onClick={handleShareResult}
            className="shrink-0 rounded-full bg-[#202343] px-4 py-2 text-xs font-extrabold text-[#FAF8F1] hover:bg-[#E25955] transition cursor-pointer"
          >
            🔗 결과 복사하기
          </button>
        </div>
      )}
    </section>
  );
};
