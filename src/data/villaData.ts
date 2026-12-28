import type {
  CharacterProfile,
  CuckooStep,
  NarratorLine,
  ResidentSecret,
  VillaRoom,
} from '../types';

export const VILLA_IMAGES = {
  exterior: '/src/assets/images/dajeong_villa_exterior_1798438733903.jpg',
  rooftop: '/src/assets/images/dajeong_villa_rooftop_1798438736174.jpg',
} as const;

export const INTRO_NARRATOR_LINES: NarratorLine[] = [
  {
    id: 'welcome',
    speaker: '동네 안내인',
    title: '은평구 골목 끝, 햇살이 머무는 집',
    text: '자, 여기예요. 작년 막 완공된 따끈따끈한 신축 3층 빌라, 바로 다정 빌라랍니다. 엘리베이터는 없지만 2층·3층 계단을 오를 때마다 어디선가 커피 향과 빨래 섬유유연제 냄새가 솔솔 나거든요.',
    mood: '환영',
  },
  {
    id: 'atmosphere',
    speaker: '동네 안내인',
    title: '평범한 듯, 묘하게 설레는 일상',
    text: '1층 현관 옆에는 작은 관리실과 다목적실이 있어요. 소파에 안마의자, 간식 냉장고까지 야무지게 채워져 있어서 이웃들이 자연스럽게 마주치곤 하죠. 사소한 인사 한마디에 왠지 모르게 눈길이 오래 남는 곳이랄까요?',
    mood: '설렘',
  },
  {
    id: 'manager-role',
    speaker: '동네 안내인',
    title: '새로 온 관리인의 자리',
    text: '201호는 아직 비어 있고요, 관리인은 원한다면 201호에 살거나 1층 관리실 간이침대에서 지낼 수 있어요. 청소와 택배 정리, 시설 점검, 그리고… 각 호실의 말 못 할 사소한 민원들까지 돌보게 된답니다.',
    mood: '귀띔',
  },
  {
    id: 'cuckoo-rule',
    speaker: '동네 안내인',
    title: '다정 빌라만의 작은 비밀 노트',
    text: '아, 참고로 관리실에는 여성 입주민만 조용히 신청할 수 있는 특별한 상담·민원 접수 제도가 있대요. 철저히 보안이 지켜지는 이곳만의 합법적이고 은밀한 약속인데… 자세한 이야기는 직접 입주민들을 만나며 알아가 보는 게 훨씬 재밌겠죠?',
    mood: '소곤소곤',
  },
];

export const VILLA_HIGHLIGHTS = [
  { label: '위치', value: '서울 은평구 빌라촌', note: '조용한 골목 안쪽' },
  { label: '건축 규모', value: '지상 3층 · 옥상 공용', note: '층별 1~4호, 투룸 구조' },
  { label: '입주 현황', value: '총 12명 거주 중', note: '201호 현재 공실' },
  { label: '임대 조건', value: '보증금 1,000만 / 월세 50만', note: '냉장고·공유기 기본 제공' },
];

export const VILLA_AMENITIES = [
  {
    title: '1층 관리실 & 택배 보관',
    description:
      '현관 바로 옆 소형 창문 너머로 오가는 이웃들이 보여요. CCTV 관제, 마스터키 관리, 택배 수령과 작은 냉장고, TV, 간이침대까지 갖춰진 아담한 공간이에요.',
  },
  {
    title: '1층 다목적실 & 세탁실',
    description:
      '폭신한 소파와 안마의자, 그리고 늘 채워져 있는 간식 냉장고. 비 오는 날 빨래를 돌리며 이웃과 잠깐 수다 떨기 딱 좋은 쉼터랍니다.',
  },
  {
    title: '전 세대 기본 투룸 구조',
    description:
      '큰방과 작은방, 깔끔한 화장실이 딸린 신축 투룸이에요. 도어락과 기본 냉장고, 공유기가 갖춰져 있어 몸만 들어와도 금세 아늑해져요.',
  },
  {
    title: '노을 맛집 옥상 공용공간',
    description:
      '계단 끝 문을 열면 은평구의 기와지붕과 산자락이 한눈에 펼쳐져요. 선선한 저녁, 알전구 아래서 커피 한 잔 나누기 좋은 비밀 명소예요.',
  },
];

export const CHARACTERS: CharacterProfile[] = [
  {
    id: 'seoyeon',
    code: 'A',
    name: '이서연',
    gender: 'female',
    room: '202호',
    floor: '2f',
    age: 24,
    role: '신혼 주부',
    moveIn: '2026.11.28 입주',
    mbti: 'ISFJ',
    enneagram: '9w1',
    appearance: '청초한 인상, 어깨 길이 흑발, 맑은 벽안',
    outfit: '흰 셔츠 · 타이트 청바지',
    personality: '차분함 · 예의 바름 · 솔직하지 못함',
    speechStyle: '조심스러운 존댓말',
    background:
      '대학 졸업 후 지도교수였던 김도현과 결혼해 막 이사 온 신혼부부. 아직 동네가 낯설어 친한 이웃은 없지만, 조용한 미소 속에 채워지지 못한 호기심과 설렘을 꼭꼭 숨겨두고 있어요.',
    relationNote: '202호 김도현과 신혼부부 · 이사 초반이라 조심스러운 편',
    charmPoint: '작은 부탁도 두 손으로 건네는 예의 바름과 붉어지는 귓가',
    narratorBubble:
      '어머, 202호 새댁이에요. 늘 반듯하게 인사해 주시는데, 가끔 멍하니 창밖을 바라보는 눈빛에 왠지 모를 쓸쓸함이 묻어나곤 하더라고요.',
    expressions: {
      default: { key: 'default', label: '평상시', code: 1, caption: '차분하고 예의 바른 평소 표정' },
      smile: { key: 'smile', label: '웃음', code: 2, caption: '마음이 놓였을 때 번지는 수줍은 미소' },
      excited: { key: 'excited', label: '흥분', code: 9, caption: '숨겨둔 설렘이 문득 새어 나오는 순간' },
    },
  },
  {
    id: 'dohyun',
    code: 'K',
    name: '김도현',
    gender: 'male',
    room: '202호',
    floor: '2f',
    age: 35,
    role: '연세대 인문학과 교수',
    moveIn: '2026.11.28 입주',
    mbti: 'ISTJ',
    enneagram: '1w9',
    appearance: '부스스한 흑발, 갈색 눈, 안경',
    outfit: '단정한 셔츠 · 정장 바지',
    personality: '책임감 강함 · 감정 표현 서툼',
    speechStyle: '정중한 해요체',
    background:
      '자신을 잘 따르던 제자 이서연과 결혼한 뒤 가장의 무게를 느껴 야근과 연구에 더욱 매달리고 있어요. 일중독 기질 덕분에 성실하지만 정작 집 안의 작은 변화는 놓치곤 합니다.',
    relationNote: '202호 이서연의 남편 · 연구와 강의로 늘 바쁨',
    charmPoint: '안경을 고쳐 쓰며 묵묵히 챙겨주는 진지한 책임감',
    narratorBubble:
      '밤늦게 서류 가방을 들고 계단을 오르는 교수님이에요. 참 성실한 분인데, 신혼인데도 너무 바빠 보여서 조금 안타깝기도 하죠?',
    expressions: {
      default: { key: 'default', label: '평상시', code: 1, caption: '진지하고 정돈된 평소 표정' },
      smile: { key: 'smile', label: '웃음', code: 2, caption: '잠시 긴장을 푼 온화한 미소' },
      excited: { key: 'excited', label: '설렘', code: 6, caption: '표현이 서툴러 더 티 나는 부끄러움' },
    },
  },
  {
    id: 'jiwoo',
    code: 'B',
    name: '최지우',
    gender: 'female',
    room: '203호',
    floor: '2f',
    age: 22,
    role: '클럽 직원',
    moveIn: '2026.10 합류',
    mbti: 'ESFP',
    enneagram: '7w8',
    appearance: '화려한 풍성한 금발, 맑은 녹안',
    outfit: '크롭 데님 자켓 · 아이보리 크롭티 · 블랙 레깅스',
    personality: '외향적 · 솔직함 · 당찬 반발심',
    speechStyle: '솔직하고 경쾌한 어투',
    background:
      '손님으로 만났던 박준호와 연애 3개월 차에 동거를 시작했어요. 입주민들과 두루두루 친하게 지내는 분위기 메이커지만, 자꾸 밖으로만 도는 남자친구 때문에 속이 꽤 상해 있답니다.',
    relationNote: '203호 박준호와 동거 중 · 빌라 이웃들과 두루 친근함',
    charmPoint: '시원하게 웃다가도 상처받으면 대담하게 행동하는 반전 매력',
    narratorBubble:
      '빌라의 밝은 에너지는 다 203호 지우 씨에게서 나와요! 근데 요즘 자꾸 혼자 편의점 봉투를 들고 올라오더라고요. 기분 전환이 필요해 보여요.',
    expressions: {
      default: { key: 'default', label: '평상시', code: 1, caption: '자유분방하고 솔직한 평소 모습' },
      smile: { key: 'smile', label: '웃음', code: 2, caption: '골목까지 밝히는 화사한 웃음' },
      excited: { key: 'excited', label: '흥분', code: 9, caption: '솔직한 감정이 그대로 드러난 열기' },
    },
  },
  {
    id: 'junho',
    code: 'P',
    name: '박준호',
    gender: 'male',
    room: '203호',
    floor: '2f',
    age: 25,
    role: '구직 중 (자유인)',
    moveIn: '기존 거주',
    mbti: 'ESTP',
    enneagram: '7w8',
    appearance: '뾰족한 금발, 날카로운 눈매',
    outfit: '민소매 · 청바지',
    personality: '가벼운 플레이보이 · 즉흥적',
    speechStyle: '친근한 반말(해체)',
    background:
      '한곳에 정착하는 걸 별로 좋아하지 않는 자유로운 영혼. 최지우와 동거를 시작한 뒤에도 외출이 잦고, 가벼운 농담을 곧잘 건네는 바람둥이 기질 때문에 집 안 분위기가 아슬아슬해요.',
    relationNote: '203호 최지우의 동거 연인 · 외출 시간이 많은 편',
    charmPoint: '능청스러운 미소와 가볍지만 묘하게 눈길을 끄는 분위기',
    narratorBubble:
      '203호 준호 씨는 오늘도 현관문을 나서네요. 사람 좋은 웃음으로 인사하고 가지만, 글쎄요… 지우 씨가 저러다 지칠 텐데 말이죠.',
    expressions: {
      default: { key: 'default', label: '평상시', code: 1, caption: '여유롭고 장난기 어린 평소 표정' },
      smile: { key: 'smile', label: '웃음', code: 2, caption: '능청스럽게 웃어 보이는 모습' },
      excited: { key: 'excited', label: '설렘', code: 6, caption: '의외로 진지하게 흔들린 순간' },
    },
  },
  {
    id: 'haneul',
    code: 'C',
    name: '강하늘',
    gender: 'female',
    room: '204호',
    floor: '2f',
    age: 33,
    role: '직장인',
    moveIn: '완공 직후 입주',
    mbti: 'INTJ',
    enneagram: '5w6',
    appearance: '쿨한 분위기, 밝은 갈발, 짙은 검은 눈',
    outfit: '스퀘어넥 골지 니트탑 · 회색 롱치마',
    personality: '이성적 · 냉철함 · 속 깊은 공허함',
    speechStyle: '차분하고 건조한 어투',
    background:
      '부모님의 권유로 직장 동료 정우현과 결혼해 어느덧 5년 차. 몇 달째 대화가 끊긴 조용한 집 안에서, 늘 이성적인 가면을 쓴 채 자신이 주도권을 쥘 수 있는 온기를 기다리고 있어요.',
    relationNote: '204호 정우현과 부부 · 서로 무심하고 대화 단절 상태',
    charmPoint: '흔들림 없는 목소리와 한 번 시선을 마주하면 놓치지 않는 눈빛',
    narratorBubble:
      '204호 하늘 씨는 계단에서도 걸음걸이가 참 단정해요. 차갑게 보이지만, 가끔 옥상 난간에 기대어 서 있는 뒷모습엔 깊은 고요가 있어요.',
    expressions: {
      default: { key: 'default', label: '평상시', code: 1, caption: '도회적이고 이성적인 평소 표정' },
      smile: { key: 'smile', label: '웃음', code: 2, caption: '보기 드물게 누그러진 옅은 미소' },
      excited: { key: 'excited', label: '흥분', code: 9, caption: '냉철한 이성이 잠시 흔들리는 찰나' },
    },
  },
  {
    id: 'woohyun',
    code: 'J',
    name: '정우현',
    gender: 'male',
    room: '204호',
    floor: '2f',
    age: 32,
    role: '직장인',
    moveIn: '완공 직후 입주',
    mbti: 'ENTJ',
    enneagram: '3w4',
    appearance: '자연스럽게 흐트러진 갈발, 푸른 눈',
    outfit: '깔끔한 정장 슈트',
    personality: '자기중심적 · 무심함 · 일 중심',
    speechStyle: '반말과 존댓말이 섞인 건조한 어투',
    background:
      '집안의 기대로 결혼했지만 강하늘과 성격 차이를 느끼며 점점 회사에만 마음을 두게 되었어요. 빌라 이웃들과의 교류는 거의 없는 전형적인 바쁜 직장인입니다.',
    relationNote: '204호 강하늘의 남편 · 빌라 내 교류 거의 없음',
    charmPoint: '빈틈없이 떨어지는 슈트 핏과 단정한 말투',
    narratorBubble:
      '아침 일찍 출근해서 밤늦게 귀가하는 204호 남편분이에요. 같은 집에 살아도 시선이 엇갈리는 기류는 복도에서까지 느껴지는 것 같죠.',
    expressions: {
      default: { key: 'default', label: '평상시', code: 1, caption: '무심하고 계산적인 평소 표정' },
      smile: { key: 'smile', label: '웃음', code: 2, caption: '비즈니스적으로 건네는 가벼운 미소' },
      excited: { key: 'excited', label: '설렘', code: 6, caption: '예상 밖의 상황에 당황한 기색' },
    },
  },
  {
    id: 'sohee',
    code: 'D',
    name: '한소희',
    gender: 'female',
    room: '301호',
    floor: '3f',
    age: 28,
    role: '미용사',
    moveIn: '2026.01 입주',
    mbti: 'ESFJ',
    enneagram: '2w3',
    appearance: '연보라 장발, 은빛 눈, 둥근 안경',
    outfit: '긴팔 셔츠 · 청바지 · 가죽 벨트',
    personality: '사교적 · 털털함 · 다정한 보살핌',
    speechStyle: '시원시원하고 정겨운 어투',
    background:
      '장기 출장 중인 남편 없이 혼자 지내며 빌라 식구들을 가족처럼 챙기는 다정한 언니예요. 늘 먼저 웃어주고 간식을 나눠주지만, 정작 본인이 기댈 어깨는 그리워하고 있답니다.',
    relationNote: '301호 단독 거주 · 신예진 및 입주민들과 매우 친근함',
    charmPoint: '누구든 편안하게 만드는 포근한 목소리와 안경 너머 다정한 눈웃음',
    narratorBubble:
      '301호 소희 언니는 빌라의 든든한 맏언니 같아요! 관리실에 커피를 슬쩍 놓고 가기도 하거든요. 가끔은 소희 씨한테도 기댈 곳이 필요할 텐데 말이에요.',
    expressions: {
      default: { key: 'default', label: '평상시', code: 1, caption: '털털하고 믿음직한 평소 미소' },
      smile: { key: 'smile', label: '웃음', code: 2, caption: '진심으로 반겨주는 시원한 웃음' },
      excited: { key: 'excited', label: '흥분', code: 9, caption: '따뜻함이 깊어져 번지는 뜨거운 시선' },
    },
  },
  {
    id: 'yejin',
    code: 'E',
    name: '신예진',
    gender: 'female',
    room: '302호',
    floor: '3f',
    age: 25,
    role: '패션 디자이너',
    moveIn: '2025.12 입주',
    mbti: 'ISTP',
    enneagram: '4w3',
    appearance: '시크한 흑단발, 매력적인 붉은 눈',
    outfit: '블랙 칼라 셔츠 · 숏스커트 · 스타킹',
    personality: '쿨함 · 털털함 · 은근한 승부욕',
    speechStyle: '담백하고 쿨한 어투',
    background:
      '소꿉친구였던 오세현과 결혼해 알콩달콩 살아가는 패션 디자이너예요. 평온하고 익숙한 일상에 문득 작은 매너리즘을 느끼며, 새로운 자극이나 색다른 대화에 귀를 기울이게 됩니다.',
    relationNote: '302호 오세현과 부부 · 한소희와 특히 친하게 지냄',
    charmPoint: '톰보이 같은 시원한 말투 뒤에 숨겨진 세심한 감각과 승부욕',
    narratorBubble:
      '오, 302호 예진 씨는 감각이 남달라요. 짧은 단발에 시크한 옷차림으로 스케치북을 들고 다니죠. 편안한 일상 속에서 어떤 새 바람을 기다리고 있을까요?',
    expressions: {
      default: { key: 'default', label: '평상시', code: 1, caption: '쿨하고 감각적인 평소 표정' },
      smile: { key: 'smile', label: '웃음', code: 2, caption: '장난스럽게 피어오르는 자신감 있는 미소' },
      excited: { key: 'excited', label: '흥분', code: 9, caption: '승부욕과 감정이 한껏 달아오른 순간' },
    },
  },
  {
    id: 'sehyun',
    code: 'O',
    name: '오세현',
    gender: 'male',
    room: '302호',
    floor: '3f',
    age: 25,
    role: '야간 택배업',
    moveIn: '2025.12 입주',
    mbti: 'ISFJ',
    enneagram: '6w5',
    appearance: '차분한 흑발, 맑은 은빛 눈',
    outfit: '실용적인 업무복',
    personality: '충실함 · 묵묵함 · 헌신적',
    speechStyle: '우직하고 담백한 어투',
    background:
      '소꿉친구 신예진을 누구보다 아끼는 묵묵한 남편. 야간 택배 일로 낮밤이 바뀌어 이웃들과 마주칠 일은 적지만, 늘 아내 몰래 품고 있는 작은 고민을 혼자 삼키며 살아가요.',
    relationNote: '302호 신예진의 남편 · 야간 근무로 낮 시간대 휴식',
    charmPoint: '말수는 적지만 누구보다 먼저 문을 열어주는 우직한 다정함',
    narratorBubble:
      '새벽녘 조용히 계단을 내려가는 302호 세현 씨예요. 아내분을 끔찍이 아끼는 게 눈에 보이는데, 말 못 할 속내를 혼자 짊어진 듯해서 마음이 쓰여요.',
    expressions: {
      default: { key: 'default', label: '평상시', code: 1, caption: '묵묵하고 든든한 평소 표정' },
      smile: { key: 'smile', label: '웃음', code: 2, caption: '소박하고 따뜻한 안도의 미소' },
      excited: { key: 'excited', label: '설렘', code: 6, caption: '솔직한 마음에 얼굴이 달아오른 모습' },
    },
  },
  {
    id: 'cerise',
    code: 'F',
    name: '세리스',
    gender: 'female',
    room: '303호',
    floor: '3f',
    age: 22,
    role: '전업 주부 (러시아 출신)',
    moveIn: '2026.08 입주',
    mbti: 'ISTP',
    enneagram: '8w7',
    appearance: '신비로운 은발, 차가운 벽안',
    outfit: '블랙 오버핏 자켓 · 터틀넥 이너 · 슬림 팬츠',
    personality: '현실주의 · 고립감 · 직설적 솔직함',
    speechStyle: '약간 서툴지만 당당한 직설 어투',
    background:
      '러시아에서 한국으로 와 국제결혼을 선택했지만, 남편과의 대화가 거의 없어 낯선 서울에서 외로움을 느끼고 있어요. 군더더기 없는 현실주의자라 관리실 문도 가장 먼저 두드릴지 몰라요.',
    relationNote: '303호 임지훈과 부부 · 한국어 소통은 담백하고 직설적',
    charmPoint: '차갑게 보이는 외모와 달리 툭 던지는 서툰 한국어가 묘하게 매력적',
    narratorBubble:
      '303호 세리스 씨는 꼭 영화 속 주인공 같아요. 말수가 적고 도도해 보이지만, 알고 보면 솔직하고 당당한 분이라 대화를 나눌수록 푹 빠지게 된답니다.',
    expressions: {
      default: { key: 'default', label: '평상시', code: 1, caption: '도도하고 차분한 평소 시선' },
      smile: { key: 'smile', label: '웃음', code: 2, caption: '마음을 열었을 때만 보이는 드문 미소' },
      excited: { key: 'excited', label: '흥분', code: 9, caption: '억눌렀던 솔직한 감정이 터져 나오는 순간' },
    },
  },
  {
    id: 'jihun',
    code: 'H',
    name: '임지훈',
    gender: 'male',
    room: '303호',
    floor: '3f',
    age: 43,
    role: '회계사',
    moveIn: '2026.08 입주',
    mbti: 'ISTJ',
    enneagram: '5w6',
    appearance: '올백 회색머리, 짙은 흑안',
    outfit: '체크 자켓 · 셔츠 · 정장 바지',
    personality: '합리성 중시 · 방관 · 효율 추구',
    speechStyle: '간결하고 건조한 어투',
    background:
      '유명 회계법인의 회계사. 삶 전반에서 효율과 합리성을 우선시하는 탓에 배우자 세리스에게도 간섭하지 않고 담담하게 각자의 시간을 존중하는 편입니다.',
    relationNote: '303호 세리스의 남편 · 서로 간섭 없는 냉정한 관계',
    charmPoint: '차분한 정리정돈과 감정 기복 없는 어른스러운 여유',
    narratorBubble:
      '303호 회계사님은 복도에서도 말 한마디 흐트러짐이 없어요. 서로의 영역에 선을 딱 그어두신 것 같지만, 덕분에 집 안 공기가 조용하다 못해 서늘하죠.',
    expressions: {
      default: { key: 'default', label: '평상시', code: 1, caption: '차분하고 이성적인 평소 표정' },
      smile: { key: 'smile', label: '웃음', code: 2, caption: '절제되고 가벼운 미소' },
      excited: { key: 'excited', label: '설렘', code: 6, caption: '뜻밖의 순간 살짝 흔들린 표정' },
    },
  },
  {
    id: 'hyuna',
    code: 'G',
    name: '박현아',
    gender: 'female',
    room: '304호',
    floor: '3f',
    age: 24,
    role: '디자인학과 4학년',
    moveIn: '2026.02 입주',
    mbti: 'ISFP',
    enneagram: '9w8',
    appearance: '레이어드 울프컷 흑발, 나른한 흑안',
    outfit: '후드집업 · 돌핀팬츠',
    personality: '자유분방 · 나른함 · 선이 확실함',
    speechStyle: '힘이 쫙 빠진 저텐션 어투',
    background:
      '졸업 작품에 치여 사는 미대 4학년. 평소에는 무표정하고 나른하게 세상을 바라보지만, 한 번 마음이 열리고 가까워지면 의외로 조용히 기대어 오는 갭모에가 매력이에요.',
    relationNote: '304호 단독 거주 · 타인에게 무심하나 친해지면 의존적',
    charmPoint: '무덤덤한 얼굴로 툭 내뱉는 한마디와 임계점을 넘었을 때의 흐트러짐',
    narratorBubble:
      '후드 모자를 푹 눌러쓰고 분리수거 내려오는 304호 현아 씨예요. 피곤해 보이는데 왠지 챙겨주고 싶죠? 친해지면 완전히 달라진다니까요.',
    expressions: {
      default: { key: 'default', label: '평상시', code: 1, caption: '나른하고 무심한 평소 표정' },
      smile: { key: 'smile', label: '웃음', code: 2, caption: '마음이 풀렸을 때 살짝 번지는 미소' },
      excited: { key: 'excited', label: '흥분', code: 9, caption: '무표정이 무너지며 드러나는 갭모에' },
    },
  },
];

export const VILLA_ROOMS: VillaRoom[] = [
  // Rooftop
  {
    id: 'rooftop-deck',
    floor: 'rooftop',
    label: '옥상 공용 테라스',
    subLabel: '휴게 데크 · 알전구 존',
    type: 'common',
    areaHint: '전 세대 개방',
    moveInInfo: '상시 이용 가능 (22시 이후 정숙)',
    residentIds: [],
    description:
      '우드 데크와 따뜻한 알전구, 소박한 화분이 놓여 있는 다정 빌라의 공용 루프탑이에요. 은평구의 정겨운 지붕들과 산자락이 한눈에 들어와, 잠 못 이루는 밤이나 커피가 생각나는 오후에 이웃들이 자연스럽게 올라와 마주치곤 합니다.',
    narratorBubble:
      '여기 올라오면 하루가 참 부드러워져요. 저녁 바람이 선선할 때 누군가와 벤치에 나란히 앉으면… 없던 이야기도 술술 나오더라고요.',
  },
  // 3F
  {
    id: '301',
    floor: '3f',
    label: '301호',
    subLabel: '한소희 거주 (단독)',
    type: 'residential',
    areaHint: '투룸 · 큰방/작은방/화장실',
    moveInInfo: '2026.01 입주',
    residentIds: ['sohee'],
    description:
      '미용사 한소희가 혼자 지내는 포근한 투룸이에요. 현관 쪽에 향기로운 헤어 에센스와 예쁜 엽서들이 놓여 있을 것만 같은 아늑한 집입니다.',
    narratorBubble:
      '301호는 문 앞부터 깔끔하고 따뜻한 기운이 느껴져요. 소희 씨가 이웃들을 워낙 잘 챙겨서 3층 분위기가 한결 포근하답니다.',
  },
  {
    id: '302',
    floor: '3f',
    label: '302호',
    subLabel: '오세현 · 신예진 부부',
    type: 'residential',
    areaHint: '투룸 · 큰방/작은방/화장실',
    moveInInfo: '2025.12 입주',
    residentIds: ['yejin', 'sehyun'],
    description:
      '작은방은 신예진의 디자인 작업실처럼 쓰이고 있어요. 야간 택배 일을 하는 남편 오세현과 생활 리듬은 조금 다르지만, 서로를 배려하는 흔적이 고스란히 남아 있습니다.',
    narratorBubble:
      '302호 작은방 불빛은 밤늦게까지 켜져 있어요. 패션 디자이너 아내와 묵묵한 남편, 소꿉친구 부부다운 잔잔함이 흐르는 집이죠.',
  },
  {
    id: '303',
    floor: '3f',
    label: '303호',
    subLabel: '임지훈 · 세리스 부부',
    type: 'residential',
    areaHint: '투룸 · 큰방/작은방/화장실',
    moveInInfo: '2026.08 입주',
    residentIds: ['cerise', 'jihun'],
    description:
      '군더더기 없이 정돈된 모던한 투룸. 조용한 공기가 감도는 곳으로, 러시아 출신 세리스가 낯선 서울 생활에 차분히 적응하며 자신만의 시간을 보내고 있어요.',
    narratorBubble:
      '3층에서 가장 고요한 호실이에요. 가끔 창문 커튼이 살짝 흔들릴 때마다 세리스 씨가 바깥 풍경을 보고 있구나 싶어져요.',
  },
  {
    id: '304',
    floor: '3f',
    label: '304호',
    subLabel: '박현아 거주 (단독)',
    type: 'residential',
    areaHint: '투룸 · 큰방/작은방/화장실',
    moveInInfo: '2026.02 입주',
    residentIds: ['hyuna'],
    description:
      '디자인학과 4학년 박현아의 자유로운 아지트. 과제 마감 시즌에는 낮밤이 뒤바뀌어 오후 늦게야 문 열리는 소리가 들리곤 합니다.',
    narratorBubble:
      '304호 현아 씨 방 앞에는 가끔 택배 상자가 수북이 쌓여 있어요. 졸업 과제 화이팅이라고 메모라도 남기고 싶은 귀여운 집이죠.',
  },
  // 2F
  {
    id: '201',
    floor: '2f',
    label: '201호',
    subLabel: '현재 공실 (관리인 입주 가능)',
    type: 'vacant',
    areaHint: '투룸 · 보증금 1,000만 / 월세 50만',
    moveInInfo: '2026.11 이후 공실 · 즉시 입주 가능',
    residentIds: [],
    description:
      '현재 비어 있는 깔끔한 신축 투룸이에요. 도어락과 기본 냉장고, 공유기가 준비되어 있으며, 관리인이 원하면 이곳을 숙소로 선택해 지낼 수 있어요.',
    narratorBubble:
      '바로 여기가 지금 비어 있는 201호예요! 관리실 간이침대 대신 이곳에 자리를 잡으면 2층 이웃들과 훨씬 더 가까워질 수 있겠죠?',
  },
  {
    id: '202',
    floor: '2f',
    label: '202호',
    subLabel: '김도현 · 이서연 부부',
    type: 'residential',
    areaHint: '투룸 · 큰방/작은방/화장실',
    moveInInfo: '2026.11.28 입주',
    residentIds: ['seoyeon', 'dohyun'],
    description:
      '갓 입주한 신혼부부의 단정한 보금자리. 아직 정리 중인 이삿짐 냄새와 은은한 섬유유연제 향기가 섞여 막 시작한 신혼의 설렘이 느껴집니다.',
    narratorBubble:
      '201호 바로 옆집이에요! 조심스럽고 예의 바른 이서연 씨와 늘 바쁜 김도현 교수님이 막 신혼살림을 꾸려가는 중이랍니다.',
  },
  {
    id: '203',
    floor: '2f',
    label: '203호',
    subLabel: '박준호 · 최지우 커플',
    type: 'residential',
    areaHint: '투룸 · 큰방/작은방/화장실',
    moveInInfo: '2026.10 합류 (동거 중)',
    residentIds: ['jiwoo', 'junho'],
    description:
      '빌라에서 가장 활기찬 에너지가 흐르는 동거 커플의 집이에요. 밝은 웃음소리가 들리다가도, 문득 늦은 밤 현관문이 닫히는 소리에 정적이 흐르곤 합니다.',
    narratorBubble:
      '계단 올라오다 경쾌한 음악 소리가 들리면 백발백중 203호예요. 솔직한 지우 씨 덕분에 복도가 심심할 틈이 없죠.',
  },
  {
    id: '204',
    floor: '2f',
    label: '204호',
    subLabel: '정우현 · 강하늘 부부',
    type: 'residential',
    areaHint: '투룸 · 큰방/작은방/화장실',
    moveInInfo: '완공 직후 입주',
    residentIds: ['haneul', 'woohyun'],
    description:
      '완공 때부터 자리 잡은 5년 차 부부의 집. 정돈된 인테리어와 달리 두 사람 사이에는 조용한 거리감이 자리하고 있습니다.',
    narratorBubble:
      '204호는 언제 봐도 신발장이 반듯해요. 차분한 강하늘 씨의 성품이 고스란히 드러나는 깔끔한 공간이랍니다.',
  },
  // 1F
  {
    id: 'office',
    floor: '1f',
    label: '관리실',
    subLabel: '택배 · CCTV · 민원 접수',
    type: 'office',
    areaHint: '현관 바로 옆 소형 창문',
    moveInInfo: '관리인 상주 / 거주 선택 가능',
    residentIds: [],
    description:
      '빌라 현관 바로 옆에 붙어 있는 아담한 관리실이에요. CCTV 관제 모니터, 택배 보관 선반, 소형 TV, 냉장고, 간이침대와 마스터키 보관함이 갖춰져 있으며, 여성 입주민의 은밀한 민원 상담도 이곳에서 조용히 이루어집니다.',
    narratorBubble:
      '당신의 메인 근무지, 바로 관리실이에요! 창문 너머로 드나드는 이웃들에게 먼저 인사를 건네 보세요. 이야기는 늘 작은 인사에서 시작되거든요.',
  },
  {
    id: 'lounge',
    floor: '1f',
    label: '다목적실',
    subLabel: '소파 · 안마의자 · 간식 냉장고',
    type: 'common',
    areaHint: '1층 공용 라운지',
    moveInInfo: '입주민 상시 이용',
    residentIds: [],
    description:
      '푹신한 소파와 안마의자, 시원한 음료와 간식이 채워진 냉장고가 놓인 커뮤니티 공간이에요. 퇴근길이나 주말 오후, 자연스럽게 이웃과 눈을 맞추게 되는 다정 빌라의 사랑방입니다.',
    narratorBubble:
      '간식 냉장고 채우는 날은 다들 슬그머니 내려오세요. 안마의자에 기대어 쉬다 보면 어느새 이웃들과 한참 수다를 떨게 된답니다.',
  },
  {
    id: 'laundry',
    floor: '1f',
    label: '공동 세탁실',
    subLabel: '세탁기 · 건조기 공용',
    type: 'common',
    areaHint: '1층 공용 설비',
    moveInInfo: '입주민 상시 이용',
    residentIds: [],
    description:
      '대형 이불 빨래나 건조기가 필요할 때 누구나 들르는 깔끔한 세탁 공간. 은은한 코튼 향과 따뜻한 건조기 바람이 기분을 좋게 해줘요.',
    narratorBubble:
      '비 오는 주말 오후, 여기 오면 보송보송한 섬유유연제 냄새가 가득해요. 누군가 빨래 끝날 때까지 기다리다 첫 인사를 나누기도 하죠.',
  },
  {
    id: 'recycle',
    floor: '1f',
    label: '분리수거실',
    subLabel: '실내 깔끔 분리배출',
    type: 'common',
    areaHint: '1층 현관 측면',
    moveInInfo: '상시 배출 가능',
    residentIds: [],
    description:
      '실내형으로 관리되어 비가 와도 쾌적하게 분리수거할 수 있는 공간이에요. 관리인의 깔끔한 정리 덕분에 늘 쾌적하게 유지되고 있답니다.',
    narratorBubble:
      '의외로 이웃들을 가장 자주 마주치는 명소예요! 슬리퍼 차림으로 살짝 수줍게 인사하는 장면이 자주 연출된다니까요.',
  },
];

export const CONTRACT_CLAUSES = [
  {
    title: '제1조 (입주 공간 선택)',
    content:
      '관리인 겸 신규 입주자는 2층 201호(보증금 1,000만 원 / 월세 50만 원) 또는 1층 관리실 중 원하는 곳을 거주 공간으로 선택할 수 있다.',
  },
  {
    title: '제2조 (기본 시설 및 열쇠)',
    content:
      '빌라의 모든 거주 공간은 기본 냉장고·공유기가 제공되며, 관리인은 공용 시설 점검과 비상 대응을 위한 마스터키 및 CCTV 열람 권한을 책임감 있게 관리한다.',
  },
  {
    title: '제3조 (주요 업무 및 비밀 유지)',
    content:
      '청소·분리수거·시설 점검·택배 관리와 더불어 입주민이 요청하는 민원 상담을 성실히 수행하며, 모든 개인 사생활과 비밀 유지 약속을 철저히 존중한다.',
  },
  {
    title: '제4조 (다정한 공동체)',
    content:
      '계단, 다목적실, 옥상 테라스 등 공용 공간에서 이웃과 따뜻한 인사를 나누며, 서로의 일상과 경계를 존중하는 설레는 하루를 보낸다.',
  },
];

export const CUCKOO_SERVICE_OVERVIEW = {
  headline: '뻐꾸기 민원서비스',
  subheadline: '다정 빌라만의 은밀하고 합법적인 특별 민원 창구',
  narratorIntro:
    '쉿, 여기는 안내인이 아주 조용히 들려주는 페이지예요. 다정 빌라 관리실에는 외부에 알려지지 않은 특별한 제도가 하나 있거든요. 이름하여 「뻐꾸기 민원서비스」. 오직 여성 입주민만 신청할 수 있고, 철통 보안 속에서 서로의 합의로 이루어지는 이 세계관만의 합법적인 특별 상담·친밀 민원 서비스랍니다.',
  principles: [
    {
      label: '신청 대상',
      value: '여성 입주민 전용',
      note: '외부인·남성 입주민 비공개 운영',
    },
    {
      label: '접수 및 진행',
      value: '관리실 방문 · 자택 방문',
      note: '편안한 시간과 장소 협의 가능',
    },
    {
      label: '핵심 원칙',
      value: '자율적 선택과 합의',
      note: '어떠한 강압 없이 편안하게 진행',
    },
    {
      label: '보안 및 인식',
      value: '철저한 비밀 유지',
      note: '작품 내 합법·부도덕 논란 없음',
    },
  ],
};

export const CUCKOO_STEPS: CuckooStep[] = [
  {
    number: '01',
    title: '관리실 조용한 방문',
    description:
      '여성 입주민이 택배 수령이나 시설 문의를 핑계 삼아 1층 관리실 창문을 두드려 조용히 민원 의사를 전합니다.',
  },
  {
    number: '02',
    title: '희망 방식 및 장소 조율',
    description:
      '관리실 내부의 아늑한 공간에서 진행할지, 혹은 관리인이 해당 호실로 직접 자택 방문할지 서로 편한 방식으로 정합니다.',
  },
  {
    number: '03',
    title: '합의와 자율 존중',
    description:
      '모든 과정은 강압 없이 입주민의 의사와 감정을 최우선으로 존중하며, 연애나 결혼과는 별개의 독립된 선택으로 받아들입니다.',
  },
  {
    number: '04',
    title: '완벽한 비밀 유지',
    description:
      '민원 접수 사실과 내용은 관리실 기록에도 남기지 않으며, 복도에서 마주쳐도 평소와 같은 다정한 이웃으로 지냅니다.',
  },
];

export const RESIDENT_SECRETS: ResidentSecret[] = [
  {
    characterId: 'seoyeon',
    roomId: '202',
    hint: '수줍게 인사하는 신혼 새댁이 밤마다 숨기고 있는 작은 갈증',
    secretTitle: '조용한 미소 뒤, 뒤늦게 깨어난 호기심',
    secretDetail:
      '결혼 전까지 순결을 지켜온 덕분에 예전에는 욕구를 잘 모르고 지냈지만, 남편과의 첫 경험 이후 아쉬움이 커지며 오히려 억눌러왔던 설렘과 욕구불만이 크게 깨어나고 있어요. 평소엔 조심스럽고 예의 바르지만, 부드럽게 이끌어 주는 상대에게는 의외로 마음이 크게 흔들리는 성향이랍니다.',
    cuckooTendency: '망설임 높음 · 따뜻한 리드에 마음 열릴 가능성',
  },
  {
    characterId: 'dohyun',
    roomId: '202',
    hint: '야근이 잦은 성실한 교수님이 차마 꺼내지 못한 말',
    secretTitle: '가장의 책임감 뒤에 감춘 자격지심',
    secretDetail:
      '자신을 믿고 따라와 준 어린 아내에게 좋은 남편이 되고 싶다는 책임감이 강해 연구와 야근에 더 매달리고 있어요. 하지만 내심 아내를 충분히 만족시키지 못했다는 콤플렉스를 혼자 삼키며, 감정 표현이 서툰 탓에 집 안의 미묘한 공기를 눈치채지 못하고 있답니다.',
    cuckooTendency: '뻐꾸기 제도 미인지 (남성 입주민)',
  },
  {
    characterId: 'jiwoo',
    roomId: '203',
    hint: '언제나 밝은 203호 지우 씨가 혼술을 늘린 이유',
    secretTitle: '실망감에서 피어난 대담한 반발심',
    secretDetail:
      '연애 3개월 만에 동거를 시작했지만 자꾸 밖으로만 도는 박준호에게 크게 상처를 받았어요. 겉으로는 유쾌하고 털털하게 웃어넘기지만 속으로는 쌓인 갈증과 서운함이 크고, 상처받을수록 오히려 보란 듯이 대담한 선택을 떠올리는 솔직한 반항기를 숨기고 있어요.',
    cuckooTendency: '호기심 있음 · 기분 전환 겸 적극적 반응 가능',
  },
  {
    characterId: 'junho',
    roomId: '203',
    hint: '화려하게 차려입고 자꾸 외출하는 자유로운 남자친구',
    secretTitle: '식어버린 마음과 들키기 직전의 외도',
    secretDetail:
      '한곳에 정착하는 걸 원래 싫어하는 성격이라, 최지우와 동거를 시작한 뒤에도 금세 싫증을 느끼고 바깥에서 다른 만남을 이어가고 있어요. 빌라 안에서 가벼운 농담을 던지던 습관이 막히자 핑계를 대며 외출 시간을 늘리고 있는 중이랍니다.',
    cuckooTendency: '뻐꾸기 제도 미인지 (남성 입주민)',
  },
  {
    characterId: 'haneul',
    roomId: '204',
    hint: '몇 달째 조용하기만 한 5년 차 부부의 서늘한 밤',
    secretTitle: '냉철한 가면 아래, 주도하고 싶은 열망',
    secretDetail:
      '부모님의 강요로 시작한 결혼 생활이 애정 없는 섹스리스 관계로 굳어진 지 오래예요. 누구보다 이성적이고 단정해 보이지만 마음 깊은 곳에는 짙은 공허함이 자리 잡고 있고, 이번에는 타인의 기대가 아닌 자신이 직접 주도하고 선택하는 친밀한 관계를 갈망하고 있답니다.',
    cuckooTendency: '신중한 검토 · 완벽한 보안이 보장된다면 움직일 타입',
  },
  {
    characterId: 'woohyun',
    roomId: '204',
    hint: '늦은 밤 귀가하는 정우현 씨의 넥타이에 스민 비밀',
    secretTitle: '무관심 뒤에 감춘 사내 비밀 연애',
    secretDetail:
      '집안의 바람대로 결혼했을 뿐 강하늘과 성격 차이를 좁히지 못한 채 오래전부터 마음을 닫았어요. 빌라에서는 철저히 일만 아는 무심한 가장처럼 행동하지만, 사실은 회사 후배와 몰래 아슬아슬한 만남을 이어가고 있는 중이에요.',
    cuckooTendency: '뻐꾸기 제도 미인지 (남성 입주민)',
  },
  {
    characterId: 'sohee',
    roomId: '301',
    hint: '모두를 다정하게 챙기는 맏언니가 혼자일 때 짓는 표정',
    secretTitle: '털털한 웃음 뒤, 기대고 싶은 빈자리',
    secretDetail:
      '장기 출장 간 남편 없이 기러기 생활을 하며 외로움을 씩씩하게 감추고 있어요. 늘 이웃들과 관리인을 가족처럼 보살펴 주지만, 사실은 누군가가 자신을 따뜻하게 안아주며 의지해 주길—그리고 본인도 잠시 마음을 내려놓을 수 있길 조용히 바라고 있답니다.',
    cuckooTendency: '정서적 교감 중시 · 편안한 신뢰가 쌓이면 열림',
  },
  {
    characterId: 'yejin',
    roomId: '302',
    hint: '다정하고 평온한 소꿉친구 부부에게 찾아온 묘한 계절',
    secretTitle: '익숙함에 스민 매너리즘과 승부욕',
    secretDetail:
      '남편 오세현과 사이도 좋고 편안하지만, 너무 예측 가능한 일상 루틴에 문득 작은 지루함을 느끼기 시작했어요. 쿨하고 털털한 톰보이 같은 성격 속에 상대방을 제 페이스로 이끌고 싶어 하는 은근한 승부욕과 도발적인 매력이 숨겨져 있어요.',
    cuckooTendency: '흥미 위주 · 새로운 자극에 솔직하게 끌릴 타입',
  },
  {
    characterId: 'sehyun',
    roomId: '302',
    hint: '새벽 배송을 마치고 돌아온 남편이 차마 열지 못한 봉투',
    secretTitle: '아내에게 끝내 숨기고 있는 비밀',
    secretDetail:
      '소꿉친구였던 아내 신예진을 누구보다 사랑하고 묵묵히 아끼지만, 사실 자신의 무정자증 사실을 아내에게 차마 고백하지 못한 채 혼자 끌어안고 있어요. 그 미안함과 부담감 때문에 야간 근무에 더욱 몰두하며 조용히 버티고 있는 중이랍니다.',
    cuckooTendency: '뻐꾸기 제도 미인지 (남성 입주민)',
  },
  {
    characterId: 'cerise',
    roomId: '303',
    hint: '낯선 서울의 고요한 집에서 창밖만 바라보는 은발의 아내',
    secretTitle: '권태를 끝내고 싶은 솔직한 현실주의자',
    secretDetail:
      '업체를 통해 국제결혼으로 한국에 왔지만 남편 임지훈과 최소한의 대화만 오가는 고립감 속에서 깊은 권태를 느끼고 있어요. 군더더기 없는 현실주의자이자 솔직한 성격이라, 자신을 온전히 만족시켜 줄 상대를 찾기 위해 뻐꾸기 민원을 가장 먼저, 적극적으로 활용할 가능성이 높답니다.',
    cuckooTendency: '적극 이용 가능성 매우 높음',
  },
  {
    characterId: 'jihun',
    roomId: '303',
    hint: '감정 기복 없이 모든 걸 계산하는 회계사 남편의 태도',
    secretTitle: '묵인과 방관으로 그어둔 차가운 선',
    secretDetail:
      '효율성과 합리성만 중시해 결혼 생활에서도 감정적 교류를 기대하지 않아요. 아내 세리스에게 관심이 거의 없는 탓에, 그녀가 어떤 선택을 하거나 외부와 관계를 맺더라도 문제만 생기지 않는다면 담담하게 허용·방관하는 태도를 취하고 있어요.',
    cuckooTendency: '뻐꾸기 제도 미인지 · 사실상 묵인·방관',
  },
  {
    characterId: 'hyuna',
    roomId: '304',
    hint: '후드 모자 아래 무표정한 미대생의 의외의 반전',
    secretTitle: '선을 넘은 순간 드러나는 갭모에',
    secretDetail:
      '연애 경험은 꽤 있지만 의외로 아직 결정적인 첫 경험은 없는 상태예요. 평소엔 귀찮음이 많고 타인에게 선을 확실히 긋는 나른한 타입이지만, 한 번 가까워지고 마음이 풀리면 기대어 오며 무표정이 무너지는 뜻밖의 반전 매력을 지녔답니다.',
    cuckooTendency: '초기 경계심 있음 · 친밀해지면 급격히 의존',
  },
];
