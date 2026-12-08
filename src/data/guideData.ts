export interface SeatRow {
  abbr: string;
  fullName: string;
  vibe: string;
  bestFor: string;
  shadeTip: string;
}

export interface TipChip {
  icon: string;
  title: string;
  point: string;
  tag: string;
}

export interface CommunityLink {
  icon: string;
  name: string;
  desc: string;
  badge: string;
  url: string;
  highlight?: boolean;
}

export const SEAT_ABBR_TABLE: SeatRow[] = [
  {
    abbr: '오석 (응원석)',
    fullName: '1루 레드 205~208블록',
    vibe: '🔥 기립·떼창·목청 폭발',
    bestFor: '텐션 미친 친구들 / 스트레스 해소',
    shadeTip: '5시 경기 기준 1루라 해 일찍 짐',
  },
  {
    abbr: '네석',
    fullName: '1루 네이비석 (3층)',
    vibe: '⚖️ 시야+가성비+응원 밸런스 갑',
    bestFor: '야구 입문자(두린이) 강력 추천',
    shadeTip: '지붕 그늘 많아서 여름 최고',
  },
  {
    abbr: '블석',
    fullName: '1루 블루석 (내야 하단)',
    vibe: '👀 선수 얼굴·타구음 직관',
    bestFor: '최애 선수 가까이서 보고 싶을 때',
    shadeTip: '파울볼 주의! 글러브 챙기면 굿',
  },
  {
    abbr: '테석',
    fullName: '1루 테이블석',
    vibe: '🍗 먹산 풀코스 + 쾌적함 끝판왕',
    bestFor: '부모님 동반 / 데이트 / 먹방 집중',
    shadeTip: '예매 1초 컷, 선예매 필수',
  },
  {
    abbr: '익존',
    fullName: '1루 익사이팅존',
    vibe: '⚡ 그라운드 눈높이 스릴 만점',
    bestFor: '야구 덕후 / 사진 찍기 좋은 자리',
    shadeTip: '헬멧 대여 필수, 부모님엔 비추',
  },
  {
    abbr: '외야 (그린)',
    fullName: '외야 자유석 / 그린석',
    vibe: '🍺 피크닉 감성 + 홈런볼 로또',
    bestFor: '가성비 단체 / 치맥 수다',
    shadeTip: '여름 낮경기는 선크림·모자 필수',
  },
];

export const TICKETING_TIPS: TipChip[] = [
  {
    icon: 'schedule',
    title: '베어스클럽 선예매 vs 일반예매',
    point: '경기 7일 전 오전 11시 오픈! 선예매 회원은 1시간 전(10시) 먼저 진입.',
    tag: '예매 기본',
  },
  {
    icon: 'alarm_on',
    title: '새벽 2시 10분 취소표 황금타임',
    point: '무통장 입금 미결제 표가 자정~새벽 2시 10분 사이 우르르 풀림! 알람 필수.',
    tag: '취소표 꿀팁',
  },
  {
    icon: 'bolt',
    title: '당일 오전 10시 & 경기 2시간 전',
    point: '비 예보 뜨거나 급한 일 생긴 분들 취소표가 뭉텅이로 쏟아지는 타이밍.',
    tag: '당일 존버',
  },
  {
    icon: 'groups',
    title: '단체 예매 방법 (20인 이상)',
    point: '20명 이상이면 일반 티켓팅 대신 두산 베어스 공식 홈페이지 [단체관람 신청] 이용!',
    tag: '단체 직관',
  },
];

export const PHOTO_TIPS: TipChip[] = [
  {
    icon: 'photo_camera',
    title: '유니폼 뒷모습 + 전광판 항공샷',
    point: '네이비석 맨 뒤 통로에서 등번호 보이게 뒤돌아 서면 잠실 노을+그라운드 한 컷에 다 담김.',
    tag: '인생샷 구도',
  },
  {
    icon: 'lunch_dining',
    title: '깻잎닭강정 + 맥주 + 그라운드 3단 샷',
    point: '카메라 0.5배 광각으로 음식 아래에 두고 그라운드 배경 넣으면 바로 인스타 스토리 감성.',
    tag: '먹산 인증',
  },
  {
    icon: 'wb_twilight',
    title: '매직아워는 5회말~6회초 노을 타임',
    point: '저녁 7시 전후 보랏빛 하늘 + 잠실 조명탑 켜질 때 찍으면 보정 없이도 느좋 완성.',
    tag: '시간대 꿀팁',
  },
  {
    icon: 'cruelty_free',
    title: '망곰 머리띠 & 유니폼 거울샷',
    point: '종합운동장역 5·6번 출구 올라오자마자 잠실야구장 간판 앞에서 전신샷 국룰!',
    tag: '입구 성지',
  },
];

export const PARENTS_AND_RAIN_TIPS: TipChip[] = [
  {
    icon: 'family_restroom',
    title: '부모님이랑 갈 땐 무조건 [테석] or [네석 하단]',
    point: '오렌지석(계속 일어남) & 익사이팅존(파울볼 위험)은 피하고, 화장실 가까운 복도 쪽 좌석 추천!',
    tag: '효도 직관',
  },
  {
    icon: 'umbrella',
    title: '비 오는 날엔 우산 NO! 무조건 우비!',
    point: '야구장에서 우산 쓰면 뒷사람 시야 100% 차단됨. 투명 우비 + 크록스 + 가방용 대형 비닐봉투 필수.',
    tag: '우천 매너',
  },
  {
    icon: 'thunderstorm',
    title: '우천취소 환불 & 노게임 5회 룰',
    point: '경기 개시 전 취소 = 100% 환불! 5회 종료 전 중단 = 노게임 환불, 5회 넘어가면 정식 경기 성립.',
    tag: '환불 공식',
  },
  {
    icon: 'music_note',
    title: '응원법 3분 예습 루트',
    point: '유튜브에 "두산 베어스 팀 응원가" 검색 → [승리를 위하여] + [정수빈·양의지] 3곡만 듣고 가면 끝!',
    tag: '응원 예습',
  },
];

export const SHOPPING_ITEMS: { store: '다이소' | '쿠팡'; icon: string; name: string; why: string }[] = [
  { store: '다이소', icon: 'chair_alt', name: '접이식 휴대용 방석 (2천원)', why: '잠실 플라스틱 의자 3시간 앉아있으면 엉덩이 살려줌' },
  { store: '다이소', icon: 'shopping_bag', name: '특대형 지퍼백 / 김장봉투', why: '비 올 때 & 앞사람 맥주 흘렸을 때 내 가방 완벽 방수' },
  { store: '다이소', icon: 'cleaning_services', name: '휴대용 물티슈 & 휴지', why: '닭강정 양념 손 닦기 + 의자 먼지 닦기 필수템' },
  { store: '다이소', icon: 'air', name: '미니 손풍기 & 쿨링시트', why: '여름 잠실은 한증막, 없으면 5회에 기절함' },
  { store: '쿠팡', icon: 'ac_unit', name: '보냉백 (1L 이하 페트병용)', why: '9회까지 시원한 음료 사수 (캔·병·1L 초과는 반입금지!)' },
  { store: '쿠팡', icon: 'visibility', name: '경량 8배율 야구 망원경', why: '네이비석에서도 덕아웃 선수 표정 4K로 감상 가능' },
  { store: '쿠팡', icon: 'checkroom', name: '투명 판초 우비 (두꺼운 재질)', why: '우천 경기 때 유니폼 보이게 입는 고인물 필수템' },
];

export const COMMUNITY_LINKS: CommunityLink[] = [
  {
    icon: 'storefront',
    name: '🥕 당근 두산 직관 모임 (공식 초대)',
    desc: '야알못·혼직관·먹산 파티원 상시 모집 중! 비시즌에도 야구 수다 & 단관 함께해요',
    badge: '당근 모임 🥕',
    url: 'https://daangn.com/kr/share/community/ref/invite-group/bdMLje6zX1V',
    highlight: true,
  },
  {
    icon: 'stadium',
    name: '🏟️ 잠실야구장 실제 좌석 배치도 (101~422)',
    desc: '티켓팅 1초 전 블록 번호 검색, 그늘 시간대, 폴대 시야방해 주의보까지 한눈에!',
    badge: 'SEATS.HUSTLEDOO.KR',
    url: 'https://seats.hustledoo.kr/',
  },
  {
    icon: 'smart_display',
    name: 'BEARS TV (두산 공식 유튜브)',
    desc: '선수들 덕아웃 비하인드, 출근길, 밈의 진원지! 입문자 필수 구독',
    badge: 'OFFICIAL YT',
    url: 'https://www.youtube.com/@bearstv1982',
  },
  {
    icon: 'code',
    name: 'BEARS.OS 오픈소스 GitHub',
    desc: '두산 팬 개발자·디자이너 환영! 맛집·밈·기능 PR 날리면 바로 반영해드림',
    badge: 'OPEN SOURCE PR',
    url: 'https://github.com/AuroraPark/bears-os',
  },
];
