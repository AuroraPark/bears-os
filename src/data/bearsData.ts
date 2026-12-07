export interface TimelineEvent {
  id: string;
  year: string;
  era: 'ob' | 'miracle' | 'dynasty' | 'meme' | 'now';
  badge: string;
  title: string;
  summary: string;
  fanComment: string;
  mustKnowLevel: 1 | 2 | 3 | 4 | 5;
  keywords: string[];
  isHot?: boolean;
}

export interface RuleCard {
  id: string;
  category: 'baseball' | 'stadium';
  code: string;
  title: string;
  tldr: string;
  detail: string;
  doosanTwist: string;
  difficulty: '입문' | '필수' | '고인물';
}

export interface MeoksanItem {
  id: string;
  zone: '잠실 외부' | '잠실 내부' | '원정 전설';
  name: string;
  tag: string;
  description: string;
  tip: string;
  power: number;
}

export interface QuizQuestion {
  id: number;
  tag: string;
  question: string;
  options: {
    label: string;
    sub: string;
    scores: Record<PersonaId, number>;
  }[];
}

export type PersonaId =
  | 'meoksan'
  | 'subin_pray'
  | 'miracle_dopamine'
  | 'manggom_newbie'
  | 'ob_fossil'
  | 'tenth_batter';

export interface PersonaResult {
  id: PersonaId;
  code: string;
  title: string;
  subtitle: string;
  emoji: string;
  accentColor: string;
  description: string;
  recommendedSeat: string;
  soulFood: string;
  stats: {
    hustle: number;
    meoksan: number;
    joojeop: number;
    dopamine: number;
  };
  threadsCopy: string;
}

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: '1982-ob',
    year: '1982',
    era: 'ob',
    badge: 'V1 // 원년 우승',
    title: 'OB 베어스 창단 & 불사조 박철순 22연승',
    summary:
      '1982년 1월 15일 KBO 6개 구단 중 가장 먼저 창단! 초기 연고지는 대전·충청도였다. 원년 에이스 박철순의 미친 22연승과 함께 한국시리즈 초대 통합우승(V1)을 거머쥐었다.',
    fanComment:
      '야구 입문자들아, 두산은 그냥 팀이 아니라 KBO 근본 그 자체다. 1982년 1호 우승 트로피가 우리 거임.',
    mustKnowLevel: 5,
    keywords: ['OB베어스', '박철순', '22연승', '원년우승'],
  },
  {
    id: '1985-jamsil',
    year: '1985',
    era: 'ob',
    badge: 'SEOUL // 잠실 입성',
    title: '대전에서 서울로! 잠실야구장 시대의 개막',
    summary:
      '충청도 연고를 떠나 서울로 연고지를 이전하며 잠실야구장을 홈으로 쓰기 시작했다. 이때부터 "잠실의 주인" 서사가 시작된다.',
    fanComment:
      '잠실 1루 덕아웃은 두산의 성지. 참고로 한지붕 두가족(LG)이랑 같이 쓰는데, 홈 경기 날 1루 못 잡으면 눈물 남.',
    mustKnowLevel: 4,
    keywords: ['잠실야구장', '서울연고', '1루덕아웃'],
  },
  {
    id: '1995-v2',
    year: '1994–1995',
    era: 'ob',
    badge: 'V2 // 기적의 부활',
    title: '항명 파동 딛고 1995년 한국시리즈 V2 달성',
    summary:
      '1994년 선수단 항명 파동이라는 최대 위기를 겪었지만, 김인식 감독 부임 직후인 1995년 정규시즌 막판 대역전극과 함께 한국시리즈 우승(V2)을 일궈냈다.',
    fanComment:
      '위기가 오면 오히려 강해지는 두산 특유의 뚝심("허슬두") DNA가 여기서 각성됨.',
    mustKnowLevel: 3,
    keywords: ['김인식', 'V2', '뚝심야구'],
  },
  {
    id: '1999-doosan',
    year: '1999',
    era: 'miracle',
    badge: 'REBRAND // 두산 베어스',
    title: 'OB → 두산 베어스 사명 변경 & 공포의 "우동수" 트리오',
    summary:
      '모기업 체질 개선에 따라 공식 명칭이 "두산 베어스"로 변경! 그해 타이론 우즈–김동주–심정수로 이어지는 공포의 중심타선 "우동수 트리오"가 리그를 폭격했다.',
    fanComment:
      '잠실 야구장이 대한민국에서 제일 넓어서 홈런 치기 힘든데, 우동수는 그냥 담장을 넘겨버렸음. 진짜 낭만 그 자체.',
    mustKnowLevel: 4,
    keywords: ['우동수트리오', '타이론우즈', '김동주', '두산베어스'],
  },
  {
    id: '2001-v3',
    year: '2001',
    era: 'miracle',
    badge: 'V3 // 미라클의 서막',
    title: '정규시즌 3위 업셋 우승! "미라클 두산" 탄생',
    summary:
      '정규시즌 3위로 가을야구에 올라가 준PO·PO·한국시리즈까지 도장 깨기하며 V3 달성! 단기전만 가면 눈빛이 돌변하는 "미라클 두산"의 공식 출발점.',
    fanComment:
      '두산 팬들은 9회말 투아웃에도 짐을 안 싼다. 진짜 역전할 것 같으니까. (그리고 진짜 역전함)',
    mustKnowLevel: 5,
    keywords: ['미라클두산', '업셋우승', 'V3'],
  },
  {
    id: '2004-2011',
    year: '2004–2011',
    era: 'miracle',
    badge: 'SYSTEM // 화수분 야구',
    title: '김경문 감독 & "화수분 야구 · 발야구" 완성',
    summary:
      '주전이 빠져도 2군에서 보물처럼 신예가 튀어나오는 "화수분 야구" 시스템 확립. 김현수, 이종욱, 고영민, 민병헌 등 수많은 스타를 배출하며 2008 베이징 올림픽 금메달의 주축이 됐다.',
    fanComment:
      '돈 써서 스타 사오는 게 아니라 우리가 직접 키워내는 맛! 이게 바로 두산 입덕하면 못 빠져나오는 이유.',
    mustKnowLevel: 4,
    keywords: ['화수분야구', '발야구', '김경문', '베이징키즈'],
  },
  {
    id: '2015-2021',
    year: '2015–2021',
    era: 'dynasty',
    badge: 'V4·V5·V6 // 7년 연속 KS',
    title: 'KBO 최초 7년 연속 한국시리즈 & "판타스틱 4" 왕조',
    summary:
      '2015(V4)·2016(V5)·2019(V6) 세 번의 우승 포함, 전무후무한 7년 연속 한국시리즈 진출! 특히 2016년 니퍼트·보우덴·장원준·유희관 선발 4명이 모두 15승을 넘긴 "판타스틱 4"는 역대급 전설.',
    fanComment:
      '가을이 오면 단풍보다 먼저 잠실에 두산이 뜬다는 말이 있었지... 니느님(니퍼트) 시절 얘기 꺼내면 고인물들 눈시울 붉어짐.',
    mustKnowLevel: 5,
    keywords: ['7년연속KS', '판타스틱4', '니느님', '두산왕조'],
  },
  {
    id: '2024-meme',
    year: '2024',
    era: 'meme',
    badge: 'MEME // 망곰 대란 & 7년 밈',
    title: '망그러진 곰 품절 대란, 김재호 은퇴, 그리고 "7년" 밈',
    summary:
      '역대급 귀여움의 "망곰베어스" 콜라보로 신규 팬(두린이) 대거 유입! 한편 왕조의 유격수 김재호가 은퇴했고, "4+3년이 아니라 7년"을 외쳤던 허경민의 FA KT 이적은 팬들에게 씁쓸한 밈을 남겼다.',
    fanComment:
      '망곰 유니폼은 진짜 재산이다. 그리고 "7년" 단어만 보면 아직도 살짝 ptsd 오는 고인물들 많음 ㅠㅠ',
    mustKnowLevel: 5,
    keywords: ['망곰베어스', '김재호은퇴', '허경민7년밈', '품절대란'],
  },
  {
    id: '2025-rebuild',
    year: '2025',
    era: 'now',
    badge: 'TRANSITION // 사령탑 교체',
    title: '이승엽 사퇴 → 조성환 대행 투혼 → 김원형 감독 전격 부임',
    summary:
      '2025시즌 중반 이승엽 감독 사퇴 후 조성환 감독대행이 젊은 선수들을 적극 기용하며 팀을 수습했다. 시즌 후 10월, 와이어투와이어 우승 경력의 김원형 제12대 감독이 전격 부임!',
    fanComment:
      '2025년 진짜 롤러코스터였지만 젊은 야수들이 쑥쑥 컸고, 김원형 감독님 오시면서 마운드가 완전히 살아남!',
    mustKnowLevel: 4,
    keywords: ['김원형감독', '조성환대행', '세대교체'],
  },
  {
    id: '2026-now',
    year: '2026.12 (NOW)',
    era: 'now',
    badge: '🔥 HOT ISSUE // 스토브리그',
    title: '팀 ERA 1위 가을야구 복귀 · 양의지 종신 두산 · 🚨정수빈 FA 재계약!',
    summary:
      '2026시즌 팀 평균자책점 1위(3.86)의 철벽 마운드로 가을야구(와일드카드) 복귀! 스토브리그에서 주장 양의지가 2년 55억 "종신 두산"을 선언했고, 이제 모든 팬의 시선은 2번째 FA(B등급)이자 2026 페어플레이상 수상자 "잠실 아이돌" 정수빈의 재계약에 쏠려 있다!',
    fanComment:
      '양의지 형님 종신 두산 감사해요 ㅠㅠ 이제 수빈이만 도장 찍으면 완벽하다... 수빈아 어디 가지 마!! 잠실 1루에서 계속 보고 싶다!!',
    mustKnowLevel: 5,
    keywords: ['정수빈재계약', '양의지종신두산', '김원형매직', '팀ERA1위', '조성환퓨처스컴백'],
    isHot: true,
  },
];

export const BASEBALL_RULES: RuleCard[] = [
  {
    id: 'strike-ball',
    category: 'baseball',
    code: 'RULE_01',
    title: '3스트라이크 = 아웃 / 4볼 = 1루 출루',
    tldr: '투수가 존 안에 3번 넣으면 타자 아웃, 4번 벗어나면 타자 걸어 나감.',
    detail:
      '타석에서 심판(요즘은 로봇심판 ABS!)이 스트라이크 존을 판정한다. 스트라이크 3개면 삼진 아웃, 볼 4개면 볼넷으로 1루 진루! 파울은 2스트라이크 전까지만 스트라이크로 카운트된다.',
    doosanTwist:
      '두산 투수가 삼진 잡으면 "삼진~!" 외치며 맥주 한 모금, 우리 타자가 10구 승부 끝에 볼넷 걸어 나가면 "눈야구 미쳤다!" 외치면 고인물처럼 보임.',
    difficulty: '입문',
  },
  {
    id: 'abs',
    category: 'baseball',
    code: 'RULE_02',
    title: 'ABS (로봇 심판) 시대',
    tldr: '기계가 스트라이크/볼을 0.1초 만에 판정해서 주심 이어폰으로 쏴줌.',
    detail:
      'KBO가 세계 최초로 1군에 도입한 자동 투구 판정 시스템(ABS). 사람 심판의 주관적 오심이 사라져서 이제 공이 존에 걸쳤는지 안 걸쳤는지 깔끔하게 판정된다.',
    doosanTwist:
      '전광판에 ABS 존 그래픽 뜰 때 아슬아슬하게 걸치면 "ABS 사랑해!!" 외치고, 빠지면 "기계가 고장 났네" 하는 게 국룰.',
    difficulty: '입문',
  },
  {
    id: 'double-play',
    category: 'baseball',
    code: 'RULE_03',
    title: '병살타 (더블 플레이)',
    tldr: '타구 하나로 아웃카운트 2개가 한 번에 올라가는 마법(이자 비극).',
    detail:
      '주자가 1루에 있을 때 내야 땅볼을 치면 수비수가 2루 → 1루로 공을 빠르게 던져 주자와 타자를 동시에 아웃시킨다.',
    doosanTwist:
      '우리가 수비할 때 나오면 "수비 미쳤다!! 유격수 폼 미쳤다!!" 기립박수. 우리가 공격할 때 나오면 잠시 침묵하고 깻잎닭강정 하나 입에 넣기.',
    difficulty: '필수',
  },
  {
    id: 'infield-fly',
    category: 'baseball',
    code: 'RULE_04',
    title: '인필드 플라이 (고인물 척도 1순위)',
    tldr: '무사/1사 1·2루 이상에서 내야 뜬공이 뜨면 수비수가 잡기 전에 이미 아웃 선언!',
    detail:
      '수비수가 일부러 공을 떨어뜨려서 주자 2~3명을 싹 다 아웃시키는 꼼수를 막기 위한 룰. 심판이 팔을 들며 "인필드 플라이!"를 외치면 공을 놓쳐도 타자는 자동 아웃된다.',
    doosanTwist:
      '옆 친구가 "어? 떨어졌는데 왜 아웃이야?" 할 때 "아 그거 인필드 플라이야~" 한마디 하면 바로 야구 고수 등극.',
    difficulty: '고인물',
  },
  {
    id: 'balk',
    category: 'baseball',
    code: 'RULE_05',
    title: '보크 (Balk)',
    tldr: '투수가 주자를 속이려고 이상한 반칙 동작을 하면 주자들 전부 1루씩 공짜 진루!',
    detail:
      '투수가 투구 동작에 들어갔다가 멈추거나, 세트 포지션에서 완전히 멈추지 않고 던지는 등 주자를 기만하는 반칙 행위. 솔직히 야구 10년 본 팬들도 가끔 헷갈린다.',
    doosanTwist:
      '심판이 갑자기 멈추고 주자들 걸어가면 당황하지 말고 "어우 보크네~" 한 마디만 툭 던져라. 아무도 반박 못 함.',
    difficulty: '고인물',
  },
  {
    id: '9th-two-out',
    category: 'baseball',
    code: 'RULE_06',
    title: '9회말 2아웃 = 야구의 진짜 시작',
    tldr: '야구는 시간제한이 없다. 마지막 아웃카운트 1개가 잡힐 때까지 끝난 게 아니다.',
    detail:
      '축구처럼 90분 끝나면 휘슬 부는 게 아니라, 9회말(동점이면 연장) 마지막 아웃카운트까지 승부가 이어진다.',
    doosanTwist:
      '두산 베어스 한정 공식 룰: 8회까지 지고 있어도 절대 지하철 타러 가지 마라. 9회말 미라클 역전포 못 보고 가면 평생 후회함.',
    difficulty: '필수',
  },
];

export const STADIUM_SENSE_RULES: RuleCard[] = [
  {
    id: 'first-base',
    category: 'stadium',
    code: 'SENSE_01',
    title: '두산 홈 = 무조건 1루! (레드/네이비석)',
    tldr: '잠실 두산 홈경기에서 3루 잡으면 상대팀 팬들 사이에서 숨 참아야 함.',
    detail:
      '잠실야구장 홈팀 응원석은 1루 쪽이다. 신나게 일어나서 응원하고 싶다면 1루 레드석(205~208블록 근처)이나 네이비석을 예매하자. 편하게 먹산만 즐기고 싶다면 테이블석이나 외야석도 굿!',
    doosanTwist:
      '처음 가는 두린이는 1루 네이비석 추천! 시야도 좋고, 응원 열기도 적당하고, 치킨 먹기 딱 좋음.',
    difficulty: '입문',
  },
  {
    id: 'food-policy',
    category: 'stadium',
    code: 'SENSE_02',
    title: '외부 음식 OK! 단, 캔·병·1L 초과 페트병 NO!',
    tldr: '치킨·피자·닭강정 다 들고 들어가도 되지만, 캔맥주랑 소주병은 입구에서 컷!',
    detail:
      '안전상의 이유로 캔, 유리병, 1L 초과 페트병, 도수 6도 초과 주류는 반입 금지다. 음료는 1L 이하 페트병 1인 1병, 맥주는 구장 내부에서 생맥주로 사 마시거나 규정 내 컵으로 즐기자.',
    doosanTwist:
      '입구에서 캔맥주 뺏겨서 원샷하고 들어가는 슬픈 두린이 되지 말자. 구장 안 생맥주 + 깻잎닭강정이 진리.',
    difficulty: '필수',
  },
  {
    id: 'foul-ball',
    category: 'stadium',
    code: 'SENSE_03',
    title: '파울볼 날아올 땐 폰 내려놓고 고개 들기!',
    tldr: '딱! 소리 나고 사람들이 웅성거리면 무조건 하늘 보기. 치킨보다 내 머리가 소중함.',
    detail:
      '내야석과 익사이팅존은 파울 타구가 엄청 빠르게 날아온다. 경기 중에는 공의 흐름을 보면서 먹고, "파울!" 소리가 들리면 즉시 시선을 공으로 향하자.',
    doosanTwist:
      '파울볼 잡으면 전광판에 잡혀서 일약 스타덤! (대신 옆에 어린이 두린이 있으면 쿨하게 양보하면 잠실의 영웅 등극)',
    difficulty: '입문',
  },
  {
    id: 'chant-etiquette',
    category: 'stadium',
    code: 'SENSE_04',
    title: '응원가 몰라도 괜찮아! 클래퍼만 흔들어!',
    tldr: '입장할 때 받는 종이 클래퍼로 "짝짝 짝짝짝 최강두산!"만 따라 해도 80점.',
    detail:
      '처음부터 모든 선수 응원가를 외울 필요는 없다. 7회초 끝나고 다 같이 부르는 대표곡 "승리를 위하여"랑, 정수빈·양의지 응원가 정도만 유튜브로 1분 듣고 가면 바로 동화된다.',
    doosanTwist:
      '목 쉬어서 다음 날 출근할 때 허스키 보이스 나오면 정상적으로 직관 즐긴 거임.',
    difficulty: '입문',
  },
  {
    id: 'manggom-dress',
    category: 'stadium',
    code: 'SENSE_05',
    title: '유니폼 없어도 OK! 남색/흰색 옷이면 이미 두산맨',
    tldr: '입문자라면 집에 있는 남색(네이비) 티셔츠나 망곰 굿즈 하나만 챙겨도 소속감 200%.',
    detail:
      '두산의 팀 컬러는 딥 네이비 + 레드 + 화이트! 유니폼은 잠실 구장 위팬/인터파크 스토어에서 입어보고 사는 걸 추천. 참고로 망그러진 곰(망곰베어스) 굿즈는 보일 때 바로 사야 한다.',
    doosanTwist:
      '등번호 고민된다면? 지금 스토브리그 종신 두산 양의지(#25) or 제발 재계약해줘 정수빈(#31) or 낭만의 박철순(#21)!',
    difficulty: '필수',
  },
];

export const MEOKSAN_MENU: MeoksanItem[] = [
  {
    id: 'kkaetnip',
    zone: '잠실 외부',
    name: '잠실새내 새마을시장 "깻잎닭강정"',
    tag: '먹산 필수 코스 1순위',
    description:
      '잠실 직관의 성지. 향긋한 깻잎 토핑과 바삭달콤한 닭강정의 조합은 야구장 가기 전부터 맥주를 부른다.',
    tip: '경기 시작 1시간 전엔 줄이 길지만 회전율이 빠르니 포기하지 말 것!',
    power: 35,
  },
  {
    id: 'jamsil-oneshot',
    zone: '잠실 내부',
    name: '잠실원샷 (닭강정+감튀+음료 올인원)',
    tag: '한 손 직관 치트키',
    description:
      '음료 컵 위에 닭강정과 감자튀김 트레이가 얹어진 천재적 발명품. 한 손엔 클래퍼, 한 손엔 잠실원샷 가능.',
    tip: '응원석(레드석)에서 자리 좁을 때 먹기 최강 효율!',
    power: 25,
  },
  {
    id: 'hanriver-ramen',
    zone: '잠실 내부',
    name: '잠실 야구장 즉석 라면 & 떡볶이',
    tag: '야간 경기 감성 폭발',
    description:
      '선선한 저녁 바람 맞으며 5회 클리닝 타임에 먹는 꼬들꼬들한 즉석 라면. 이건 그냥 반칙이다.',
    tip: '김밥이나 삼각김밥 하나 챙겨서 같이 먹으면 먹산 학사 학위 취득.',
    power: 20,
  },
  {
    id: 'sungsimdang',
    zone: '원정 전설',
    name: '대전 원정 "성심당" 싹쓸이 투어',
    tag: '먹산 베어스 레전드',
    description:
      '두산이 대전 원정 가는 날엔 성심당 튀김소보로와 부추빵이 동난다는 KBO 공식 도시전설. 실제로 먹산 팬들이 야구장 입장 전 양손 가득 빵봉투 들고 출근한다.',
    tip: '원정 갈 땐 야구보다 맛집 동선 먼저 짜는 게 진짜 두산 팬.',
    power: 40,
  },
  {
    id: 'gwangju-bread',
    zone: '원정 전설',
    name: '광주 원정 빵집·떡집 & 지역 상권 완판',
    tag: '지역 경제 살리는 팬덤',
    description:
      '전국 어디를 원정 가든 두산 팬들이 떴다 하면 구장 매점과 주변 맛집 재료가 조기 소진된다. 유통업계가 두산 팬을 겨냥한 상품을 낼 정도!',
    tip: '야구 보러 온 건지 먹방 투어 온 건지 헷갈린다면 제대로 입덕한 것.',
    power: 30,
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    tag: 'Q1 // 잠실 출근길',
    question: '드디어 첫 잠실 직관! 경기 시작 1시간 전, 내 손에 가장 먼저 들려 있어야 하는 것은?',
    options: [
      {
        label: '새마을시장 깻잎닭강정 + 시원한 맥주 풀세트',
        sub: '야구는 거들 뿐, 일단 배가 든든해야 응원이 나온다',
        scores: { meoksan: 3, tenth_batter: 1, subin_pray: 0, miracle_dopamine: 0, manggom_newbie: 0, ob_fossil: 0 },
      },
      {
        label: '귀염뽀짝 망그러진 곰(망곰) 유니폼 & 머리띠',
        sub: '인증샷부터 인스타 스토리에 올려야 직관이 시작됨',
        scores: { manggom_newbie: 3, meoksan: 1, subin_pray: 0, miracle_dopamine: 0, ob_fossil: 0, tenth_batter: 0 },
      },
      {
        label: '종이 클래퍼 2개 & 목캔디 (목청 예열 완료)',
        sub: '오늘 잠실 1루 지붕 뚫을 각오로 왔다',
        scores: { tenth_batter: 3, miracle_dopamine: 1, meoksan: 0, subin_pray: 0, manggom_newbie: 0, ob_fossil: 0 },
      },
      {
        label: '1982 OB 베어스 레트로 모자 + 오늘 선발 투수 스탯표',
        sub: '근본을 잊은 팬에게 미래는 없다',
        scores: { ob_fossil: 3, miracle_dopamine: 1, meoksan: 0, subin_pray: 0, manggom_newbie: 0, tenth_batter: 0 },
      },
    ],
  },
  {
    id: 2,
    tag: 'Q2 // 2026 스토브리그 초긴급',
    question: '지금 두산 프런트에서 "정수빈 2번째 FA 재계약" 협상 중이라는 속보가 떴다! 내 반응은?',
    options: [
      {
        label: '"수빈아 어디 가지 마!! 내 월급 보태줄게 종신 두산 가자 ㅠㅠ"',
        sub: '매일 밤 새벽 2시까지 기사 새로고침 중',
        scores: { subin_pray: 3, tenth_batter: 1, meoksan: 0, miracle_dopamine: 0, manggom_newbie: 0, ob_fossil: 0 },
      },
      {
        label: '"양의지도 종신 두산 했잖아! 수빈이까지 잡으면 2027 V7 무조건 간다"',
        sub: '이미 내년 한국시리즈 예매 시뮬레이션 돌리는 중',
        scores: { miracle_dopamine: 3, subin_pray: 1, meoksan: 0, manggom_newbie: 0, ob_fossil: 0, tenth_batter: 0 },
      },
      {
        label: '"잠실 아이돌 정수빈? 그 빨간 글러브에 수비 미친 잘생긴 선수 맞지?"',
        sub: '이름은 들어봤고 일단 내 원픽 후보 1순위임',
        scores: { manggom_newbie: 3, subin_pray: 1, meoksan: 0, miracle_dopamine: 0, ob_fossil: 0, tenth_batter: 0 },
      },
      {
        label: '"허경민 7년 트라우마 아직 안 가셨다... 프런트 진짜 도장 찍기 전까지 못 믿음"',
        sub: '산전수전 다 겪은 고인물의 냉철한 심장',
        scores: { ob_fossil: 3, subin_pray: 1, meoksan: 0, miracle_dopamine: 0, manggom_newbie: 0, tenth_batter: 0 },
      },
    ],
  },
  {
    id: 3,
    tag: 'Q3 // 9회말 2아웃 2점 차 패배 위기',
    question: '9회말 2아웃 주자 1·2루, 두산이 2점 지고 있다! 이때 내 행동은?',
    options: [
      {
        label: '"여기서 역전 홈런 나오면 잠실 뒤집어진다!" 심박수 180bpm',
        sub: '이 도파민 맛보려고 야구 보는 거 아님?',
        scores: { miracle_dopamine: 3, tenth_batter: 1, meoksan: 0, subin_pray: 0, manggom_newbie: 0, ob_fossil: 0 },
      },
      {
        label: '"최강두산~ 승리하리라!!" 자리에서 벌떡 일어나 목청 터지게 떼창',
        sub: '10번 타자가 포기하면 선수도 포기한다',
        scores: { tenth_batter: 3, subin_pray: 1, meoksan: 0, miracle_dopamine: 0, manggom_newbie: 0, ob_fossil: 0 },
      },
      {
        label: '긴장돼서 남은 닭강정 마지막 한 조각을 조용히 입에 넣는다',
        sub: '탄수화물과 단백질이 심장을 안정시켜 줌',
        scores: { meoksan: 3, manggom_newbie: 1, subin_pray: 0, miracle_dopamine: 0, ob_fossil: 0, tenth_batter: 0 },
      },
      {
        label: '"2001년에도, 2015년에도 이랬어... 미라클은 지금부터야"',
        sub: '이미 수십 번의 기적을 목격한 자의 여유',
        scores: { ob_fossil: 3, miracle_dopamine: 1, meoksan: 0, subin_pray: 0, manggom_newbie: 0, tenth_batter: 0 },
      },
    ],
  },
  {
    id: 4,
    tag: 'Q4 // 야구 룰 돌발 퀴즈',
    question: '친구가 "방금 심판이 보크(Balk) 선언했는데 저게 뭐야?"라고 물어본다!',
    options: [
      {
        label: '"아 그거 투수가 주자 속이려다 반칙해서 공짜로 한 베이스 주는 거야!"',
        sub: '사실 나도 반쯤 감으로 말했지만 자신감이 100점',
        scores: { ob_fossil: 2, miracle_dopamine: 2, meoksan: 0, subin_pray: 0, manggom_newbie: 0, tenth_batter: 0 },
      },
      {
        label: '"몰라 그냥 우리한테 좋은 거면 소리 질러!! 와아아아!!"',
        sub: '룰은 몰라도 분위기 파악은 0.1초 컷',
        scores: { tenth_batter: 3, manggom_newbie: 1, meoksan: 0, subin_pray: 0, miracle_dopamine: 0, ob_fossil: 0 },
      },
      {
        label: '"잠깐만, 나 지금 라면 불어서 먼저 한 젓가락 먹고 설명해줄게"',
        sub: '야구 룰보다 면발의 익힘 정도가 더 중요함',
        scores: { meoksan: 3, manggom_newbie: 1, subin_pray: 0, miracle_dopamine: 0, ob_fossil: 0, tenth_batter: 0 },
      },
      {
        label: '"어? 보크가 뭐지? 두린이 입덕 공작소에서 방금 읽었는데 까먹음 ㅎㅎ"',
        sub: '솔직하고 귀여운 뉴비 감성',
        scores: { manggom_newbie: 3, subin_pray: 1, meoksan: 0, miracle_dopamine: 0, ob_fossil: 0, tenth_batter: 0 },
      },
    ],
  },
  {
    id: 5,
    tag: 'Q5 // 대전 원정 경기 날',
    question: '주말에 두산 베어스 대전 원정 직관을 가게 됐다! 내 타임테이블 1순위는?',
    options: [
      {
        label: '오전 9시 성심당 오픈런 → 튀소·명란바게트 쓸어 담고 야구장 출근',
        sub: '먹산 특공대의 본분을 다한다',
        scores: { meoksan: 3, subin_pray: 1, miracle_dopamine: 0, manggom_newbie: 0, ob_fossil: 0, tenth_batter: 0 },
      },
      {
        label: '원정 3루 응원석 맨 앞줄 사수해서 잠실인 척 압도적 떼창',
        sub: '우리가 가는 곳이 곧 잠실이다',
        scores: { tenth_batter: 3, miracle_dopamine: 1, meoksan: 0, subin_pray: 0, manggom_newbie: 0, ob_fossil: 0 },
      },
      {
        label: '"1982년 OB 베어스 첫 연고지가 대전이었지..." 성지순례 감성',
        sub: '역사의 현장에서 가슴이 웅장해짐',
        scores: { ob_fossil: 3, subin_pray: 1, meoksan: 0, miracle_dopamine: 0, manggom_newbie: 0, tenth_batter: 0 },
      },
      {
        label: '인생네컷 찍고 망곰 키링 달고 브이로그 릴스 촬영!',
        sub: '원정 직관은 최고의 숏폼 콘텐츠다',
        scores: { manggom_newbie: 3, meoksan: 1, subin_pray: 0, miracle_dopamine: 0, ob_fossil: 0, tenth_batter: 0 },
      },
    ],
  },
  {
    id: 6,
    tag: 'Q6 // 2027 잠실 개막전 상상',
    question: '2027 시즌 개막전 잠실야구장 이벤트로 딱 하나가 실제로 열린다면, 내가 제일 가고 싶은 건?',
    options: [
      {
        label: '"잠실 먹산 푸드 페스티벌 & 두산 팬 전용 성심당 셔틀버스!"',
        sub: '먹산 브랜드화하면 진짜 전국 뉴스 탄다',
        scores: { meoksan: 3, tenth_batter: 1, subin_pray: 0, miracle_dopamine: 0, manggom_newbie: 0, ob_fossil: 0 },
      },
      {
        label: '"정수빈 종신 두산 기념 31시간 릴레이 응원 챌린지!"',
        sub: '팬심 1000% 진심 응원',
        scores: { subin_pray: 3, tenth_batter: 1, meoksan: 0, miracle_dopamine: 0, manggom_newbie: 0, ob_fossil: 0 },
      },
      {
        label: '"망곰 x 두린이 입덕 키트 & 3분 야구 룰 숏폼 시리즈!"',
        sub: '비시즌에 야알못 10만 명 입덕시키기',
        scores: { manggom_newbie: 3, miracle_dopamine: 1, meoksan: 0, subin_pray: 0, ob_fossil: 0, tenth_batter: 0 },
      },
      {
        label: '"1982~2026 미라클 두산 다큐 & 판타스틱4 레트로 데이!"',
        sub: '근본과 서사로 팬들 눈물 쏙 빼기',
        scores: { ob_fossil: 2, miracle_dopamine: 2, meoksan: 0, subin_pray: 0, manggom_newbie: 0, tenth_batter: 0 },
      },
    ],
  },
];

export const PERSONAS: Record<PersonaId, PersonaResult> = {
  meoksan: {
    id: 'meoksan',
    code: 'TYPE_01 // MEOKSAN',
    title: '성심당 털어먹는 먹산 특공대',
    subtitle: '야구는 거들 뿐, 잠실 맛집 정복이 본업',
    emoji: '🍗',
    accentColor: '#C8FF00',
    description:
      '두산 베어스가 왜 "먹산"인지 몸소 증명하는 진정한 식도락 팬! 깻잎닭강정부터 대전 성심당 원정 완판까지, 당신이 지나간 자리는 늘 매점 품절입니다. 먹다가 홈런 놓쳐도 행복하면 그만!',
    recommendedSeat: '1루 테이블석 (음식 놓을 공간 필수)',
    soulFood: '새마을시장 깻잎닭강정 + 잠실 생맥주',
    stats: { hustle: 78, meoksan: 99, joojeop: 88, dopamine: 82 },
    threadsCopy:
      '나 두산 입덕 테스트 했는데 [성심당 털어먹는 먹산 특공대🍗] 나옴ㅋㅋㅋㅋ 야구장 가면 깻잎닭강정부터 챙기는 사람 나야 나... 내년 잠실 직관 같이 갈 파티원 구함 👉 hustledoo.kr #두산베어스 #먹산 #최강두산',
  },
  subin_pray: {
    id: 'subin_pray',
    code: 'TYPE_02 // SUBIN_31',
    title: '정수빈 종신 두산 기도단장',
    subtitle: '스토브리그 새벽 2시 기사 새로고침 장인',
    emoji: '🙏',
    accentColor: '#ED1C24',
    description:
      '양의지 종신 두산에 환호하고, 이제 정수빈 FA 재계약 도장만 기다리며 매일 밤 기도하는 진성 의리파! 프랜차이즈 스타에 대한 애정이 깊고, 두산 서사에 진심으로 울고 웃는 따뜻한 팬입니다.',
    recommendedSeat: '1루 레드석 (중견수 수비 잘 보이는 곳)',
    soulFood: '응원하다 목 쉴 때 마시는 이온음료 & 치킨',
    stats: { hustle: 95, meoksan: 80, joojeop: 98, dopamine: 90 },
    threadsCopy:
      '두산 고인물 테스트 결과: [정수빈 종신 두산 기도단장🙏] 떴다... 양의지 형님 종신 두산 감사하고 이제 수빈이만 남았다 진짜 어디 가지 마ㅠㅠ 👉 hustledoo.kr #두산베어스 #정수빈 #종신두산',
  },
  miracle_dopamine: {
    id: 'miracle_dopamine',
    code: 'TYPE_03 // MIRACLE',
    title: '9회말 역전 도파민 중독자',
    subtitle: '편하게 이기면 심심함, 미라클 두산 신봉자',
    emoji: '⚡',
    accentColor: '#00E5FF',
    description:
      '9회말 2아웃에서 진짜 심장이 뛰기 시작하는 강심장! 2026년 김원형 감독 체제 팀 ERA 1위 마운드를 보며 이미 2027년 V7 한국시리즈 우승 시나리오를 완성해둔 도파민 헌터입니다.',
    recommendedSeat: '1루 익사이팅존 (타구음 직관 필수)',
    soulFood: '심장 진정용 잠실 즉석 라면',
    stats: { hustle: 96, meoksan: 75, joojeop: 91, dopamine: 99 },
    threadsCopy:
      '나 [9회말 역전 도파민 중독자⚡] 나옴ㅋㅋㅋ 두산 팬은 9회말 2아웃 전엔 절대 지하철 안 타지... 2027 김원형 매직으로 V7 가보자고!! #미라클두산 #두산베어스 #최강두산',
  },
  manggom_newbie: {
    id: 'manggom_newbie',
    code: 'TYPE_04 // MANGGOM',
    title: '망곰 보고 입덕한 천재 두린이',
    subtitle: '룰은 아직 헷갈려도 굿즈와 텐션은 이미 고인물',
    emoji: '🧸',
    accentColor: '#FF7AD9',
    description:
      '망그러진 곰 콜라보에 홀려 들어왔다가 잠실 1루의 열기에 완벽히 감겨버린 차세대 두산 에이스! 인필드 플라이는 몰라도 "최강두산!" 떼창과 인스타 릴스 감각은 이미 고인물급입니다.',
    recommendedSeat: '1루 네이비석 (시야+사진+응원 밸런스 갑)',
    soulFood: '한 손 직관 치트키 잠실원샷',
    stats: { hustle: 84, meoksan: 89, joojeop: 95, dopamine: 88 },
    threadsCopy:
      '야알못인데 두산 입덕 테스트 해보니까 [망곰 보고 입덕한 천재 두린이🧸] 나옴ㅋㅋㅋ 내년 시즌 잠실 1루에서 깻잎닭강정 먹을 파티원 구함!! #두린이 #망곰베어스 #두산베어스',
  },
  ob_fossil: {
    id: 'ob_fossil',
    code: 'TYPE_05 // 1982_OB',
    title: '1982 OB 박철순 소환하는 고인물 화석',
    subtitle: '우동수·화수분·판타스틱4 줄줄 읊는 인간 백과사전',
    emoji: '🏛️',
    accentColor: '#FFB800',
    description:
      '1982년 OB 베어스 창단부터 7년 연속 한국시리즈, 그리고 2026 스토브리그까지 두산의 모든 역사를 꿰뚫고 있는 살아있는 전설! 입문자 옆에 앉으면 3시간 동안 두산 썰을 풀 수 있습니다.',
    recommendedSeat: '중앙 네이비석 (볼배합과 수비 시프트 감상)',
    soulFood: '낭만의 통닭 + 캔 아닌 생맥주',
    stats: { hustle: 99, meoksan: 82, joojeop: 92, dopamine: 86 },
    threadsCopy:
      '두산 고인물 판독기 돌렸더니 [1982 OB 박철순 소환하는 고인물 화석🏛️] 나옴ㅋㅋㅋ 니퍼트·판타스틱4 시절 얘기 꺼내면 눈물 나는 사람 손 들어라 #두산베어스 #OB베어스 #화수분야구',
  },
  tenth_batter: {
    id: 'tenth_batter',
    code: 'TYPE_06 // NO.10',
    title: '잠실 1루 목청 터지는 최강 10번 타자',
    subtitle: '경기 끝나면 목소리 잃는 게 훈장인 열정 만수르',
    emoji: '📣',
    accentColor: '#C8FF00',
    description:
      '선수들이 지칠 때 잠실이 떠나가라 "승리를 위하여"를 부르며 경기 흐름을 바꿔버리는 두산의 진짜 무기, 최강 10번 타자! 당신이 응원석에 있는 날은 무조건 승률 200% 상승합니다.',
    recommendedSeat: '1루 레드석 206~208블록 (응원단장 바로 앞)',
    soulFood: '목 보호용 따뜻한 떡볶이 국물 & 생맥주',
    stats: { hustle: 98, meoksan: 86, joojeop: 97, dopamine: 94 },
    threadsCopy:
      '내 두산 팬 유형은 [잠실 1루 목청 터지는 최강 10번 타자📣]!! 비시즌인데 벌써 승리를 위하여 떼창하고 싶어서 근질근질함... 너는 뭐 나오냐 👉 hustledoo.kr #최강두산 #10번타자 #잠실야구장',
  },
};

export const VIRAL_SCRIPTS = [
  {
    id: 'threads-1',
    platform: 'THREADS // 쓰레드 떡상용',
    title: '어그로 100% 비시즌 입덕 영업글',
    hook: '야구 1도 모르는 친구한테 두산 영업하다가 빡쳐서 직접 앱 만들어버림',
    body: `비시즌이라 야구 없어서 미치겠는데 친구가 "두산이 왜 먹산이야? 정수빈이 누구야?" 묻길래 1982년 OB 베어스부터 2026 정수빈 FA 재계약까지 싹 다 털어서 [두산 입덕 OS] 만들어버림;;

야구 룰 3분 요약 + 잠실 먹산 로드맵 + 두린이 유형 테스트 다 넣어둠.
이거 쓰레드에서 터져서 두산 베어스 마케팅팀 귀에 들어가면 나 진짜 잠실 1루에서 깻잎닭강정 쏜다.

님들 유형 뭐 나옴? 댓글로 인증 ㄱㄱ 👇
#두산베어스 #먹산 #정수빈재계약 #두린이 #KBO #최강두산`,
  },
  {
    id: 'reels-1',
    platform: 'REELS & SHORTS // 15초 숏폼 대본',
    title: '빠른 컷편집 릴스/쇼츠 바이럴 훅',
    hook: '[0~3초] "야알못인데 두산 팬 되면 좋은 점 3가지 (진지함)"',
    body: `[0-3초] 화면: 잠실 1루 떼창 + "야알못인데 두산 팬 되면 좋은 점 3가지"
[3-7초] 1. 야구 몰라도 됨. 대전 원정 가서 성심당 빵 털어먹는 '먹산' 문화가 공식임.
[7-11초] 2. 망곰이 유니폼이 KBO 굿즈 1티어임. (입기만 해도 패션 완성)
[11-15초] 3. 지금 비시즌에 '두산 입덕 OS'에서 1분 테스트하면 내 잠실 좌석+먹산 메뉴 다 알려줌!
[자막 고정] "두산 베어스 마케팅팀 보고 계시면 연락 주세요... 저 진심입니다 🔥"`,
  },
  {
    id: 'threads-2',
    platform: 'THREADS // 정수빈 재계약 챌린지',
    title: '팬덤 화력 결집용 기도 릴레이',
    hook: '🚨 속보: 두산 팬들 지금 정수빈 재계약 기원 클릭 버튼 누르다 손가락 나갈 예정',
    body: `양의지 형님 종신 두산 확정됐는데 이제 수빈이 도장만 남았다...
기다리다 현기증 나서 웹앱에 [정수빈 종신 두산 기도 버튼] 박아버림ㅋㅋㅋ

100만 클릭 찍으면 두산 프런트랑 마케팅팀이 봐주지 않을까...?
두산 팬들아 지금 당장 기도 10번씩 누르고 스샷 인증해줘 🙏🐻⚾️
#정수빈 #두산베어스 #종신두산 #스토브리그`,
  },
];
