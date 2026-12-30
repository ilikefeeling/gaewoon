// 개운당 — 나만 열어보는 비밀 봉인 부적 (만세력 일진 + 고요한 심적 안정 문구 + Admin 호환)

export const SITUATION_CHIPS = [
    {
        id: 'ward',
        categoryKey: 'health.mind',
        label: '마음의 평온',
        shortLabel: '평온',
        hanja: '安',
        badge: '여명 · 연꽃',
        cardGradient: 'linear-gradient(155deg, #FCE0E4 0%, #F4BCC5 58%, #E79BA8 100%)',
        cardBorder: '#D5798A',
        cardInk: '#2E1419',
        cardSub: '#5E2B35',
        cardCtaBg: '#B83E53',
        accentBg: 'bg-white/85',
        accentText: 'text-[#B83E53]',
        placeholder: '예: 흔들리지 않는 나, 편안한 하루',
        motif: 'sunrise',
        palette: {
            bgStart: '#FFF5F6',
            bgMid: '#F8CED4',
            bgEnd: '#D97C8B',
            ink: '#3C2026',
            accent: '#C45365',
            secondary: '#FFFDFB',
            seal: '#D6525E',
        },
        headline: '여명 평온 부적',
        subline: 'BLUSH DAWN · SERENITY',
        missions: [
            {
                title: '내 마음을 먼저 안아주는 시간',
                reasoning: '하루의 크고 작은 염려는 조용히 간직한 부적에 잠시 맡겨두세요. 당신의 내면은 이미 충분히 단단합니다.',
                doing: '좋아하는 향기나 따뜻한 차 한 잔과 함께 4초 들이마시고 6초 내쉬는 호흡 3번 하기',
                telling: '마음속으로 “나는 오늘도 나만의 속도로 편안히 나아간다” 조용히 되뇌기',
                luckyHint: '남에게 보이지 않고 품을수록 고요한 안정감이 오래 머뭅니다.',
            },
            {
                title: '지친 마음을 밝히는 여명의 빛',
                reasoning: '복잡한 생각은 빛이 스며들면 자연스레 가벼워집니다. 오늘 하루는 부드럽고 좋은 기운이 당신을 감쌉니다.',
                doing: '잠시 창밖을 바라보며 어깨와 미간의 긴장을 천천히 풀어내기',
                telling: '마음속으로 “좋은 흐름이 나를 향해 열리고 있다” 고요히 다짐하기',
                luckyHint: '하루 한 번 나 혼자 열어볼 때 희망의 기운이 깊게 발효됩니다.',
            },
        ],
    },
    {
        id: 'wealth',
        categoryKey: 'wealth.asset',
        label: '재물과 풍요',
        shortLabel: '풍요',
        hanja: '富',
        badge: '샴페인 모란',
        cardGradient: 'linear-gradient(155deg, #FDEFC8 0%, #F5D58E 58%, #E5B65B 100%)',
        cardBorder: '#CC9A3D',
        cardInk: '#332108',
        cardSub: '#634313',
        cardCtaBg: '#9B6610',
        accentBg: 'bg-white/85',
        accentText: 'text-[#9B6610]',
        placeholder: '예: 넉넉한 여유, 원하는 연봉·수입',
        motif: 'peony',
        palette: {
            bgStart: '#FFF9EE',
            bgMid: '#F5DCB0',
            bgEnd: '#D69F58',
            ink: '#3C2912',
            accent: '#B57B3B',
            secondary: '#FFFDFB',
            seal: '#D6525E',
        },
        headline: '샴페인 모란 부적',
        subline: 'CHAMPAGNE BLOOM · PROSPERITY',
        missions: [
            {
                title: '우아하고 넉넉한 풍요의 그릇',
                reasoning: '재물은 조급함이 사라지고 마음이 단정해질 때 가장 기분 좋게 흘러들어옵니다.',
                doing: '가방이나 지갑 속 묵은 영수증을 정리하고 깔끔한 여백 만들기',
                telling: '마음속으로 “넉넉하고 반가운 풍요가 제때 나에게 닿는다” 조용히 선언하기',
                luckyHint: '조용히 품고 지킬수록 안정된 기회와 현명한 선택이 따라옵니다.',
            },
            {
                title: '기분 좋은 결실의 씨앗',
                reasoning: '오늘의 차분한 선택 하나가 기대 이상의 여유와 기쁨으로 돌아옵니다.',
                doing: '나를 위한 작은 저축이나 미래 계획을 3분만 기분 좋게 점검하기',
                telling: '마음속으로 “나의 가치와 풍요는 날마다 깊어진다” 되뇌기',
                luckyHint: '비밀 간직을 유지하며 7일간 천천히 기운을 숙성시켜 보세요.',
            },
        ],
    },
    {
        id: 'romance',
        categoryKey: 'relationship.love',
        label: '인연과 화목',
        shortLabel: '인연',
        hanja: '緣',
        badge: '봄빛 매화',
        cardGradient: 'linear-gradient(155deg, #FDE2DA 0%, #F7BDB0 58%, #EB9785 100%)',
        cardBorder: '#D67865',
        cardInk: '#381814',
        cardSub: '#6A2F27',
        cardCtaBg: '#B8483C',
        accentBg: 'bg-white/85',
        accentText: 'text-[#B8483C]',
        placeholder: '예: 따뜻한 인연, 가족 모두 건강·화목',
        motif: 'blossom',
        palette: {
            bgStart: '#FFF4F5',
            bgMid: '#F7C6CE',
            bgEnd: '#D67384',
            ink: '#401D24',
            accent: '#C44D61',
            secondary: '#FFFDFB',
            seal: '#D6525E',
        },
        headline: '봄빛 매화 부적',
        subline: 'SPRING BLOSSOM · HARMONY',
        missions: [
            {
                title: '봄볕처럼 다가오는 귀한 인연',
                reasoning: '내 마음에 따뜻한 여유가 피어나면 나를 아껴주는 좋은 사람과 화목한 기운이 자연스레 머뭅니다.',
                doing: '오늘 소중한 사람이나 거울 속 나에게 부드럽고 환한 미소 건네기',
                telling: '마음속으로 “나와 결이 맞는 다정한 인연과 평안이 곁에 머문다” 되뇌기',
                luckyHint: '비밀리에 품은 따뜻한 마음이 관계의 문을 부드럽게 열어줍니다.',
            },
            {
                title: '꽃잎처럼 가벼워지는 마음',
                reasoning: '묵은 서운함을 조용히 놓아주면 기분 좋은 소식과 온기가 그 자리를 채웁니다.',
                doing: '고마웠던 순간 하나를 떠올리며 가볍고 길게 숨 내쉬기',
                telling: '마음속으로 “우리 곁에 늘 건강하고 따뜻한 기운이 흐른다” 다짐하기',
                luckyHint: '나 혼자 조용히 확인할 때마다 마음이 한결 환해집니다.',
            },
        ],
    },
    {
        id: 'exam',
        categoryKey: 'achievement.exam',
        label: '성취와 빛',
        shortLabel: '성취',
        hanja: '成',
        badge: '세이지 일월',
        cardGradient: 'linear-gradient(155deg, #D8F1E8 0%, #A9DEC9 58%, #77C2A8 100%)',
        cardBorder: '#4A9C82',
        cardInk: '#102E26',
        cardSub: '#225245',
        cardCtaBg: '#1D6B55',
        accentBg: 'bg-white/85',
        accentText: 'text-[#1D6B55]',
        placeholder: '예: 바라는 이직·합격, 내 일의 성공',
        motif: 'peaks',
        palette: {
            bgStart: '#EFF8F5',
            bgMid: '#AED8CA',
            bgEnd: '#4A8B7C',
            ink: '#17362F',
            accent: '#3B7D6E',
            secondary: '#FFFDFB',
            seal: '#D6525E',
        },
        headline: '일월 성취 부적',
        subline: 'RISING LIGHT · ACHIEVEMENT',
        missions: [
            {
                title: '구름 위로 피어나는 나의 빛',
                reasoning: '지금까지 성실히 쌓아온 시간은 반드시 빛을 봅니다. 마음을 편히 열면 가장 좋은 길이 선명해집니다.',
                doing: '중요한 일 전 1분간 화면을 잠시 내려두고 깊고 맑게 숨 고르기',
                telling: '마음속으로 “내가 준비한 모든 노력이 온전히 빛을 발한다” 다짐하기',
                luckyHint: '중요한 순간 직전, 나 혼자 조용히 눌러 마음을 다잡으세요.',
            },
            {
                title: '막힘없이 열리는 성취의 길',
                reasoning: '긴장이 풀리고 스스로에 대한 믿음이 채워질 때 최고의 결과가 찾아옵니다.',
                doing: '오늘 이루고 싶은 핵심 한 가지를 차분히 적어두고 첫걸음 떼기',
                telling: '마음속으로 “나는 우아하고 분명하게 원하는 바를 이뤄낸다” 되뇌기',
                luckyHint: '남에게 알리지 않고 묵묵히 품을 때 결실이 더 단단해집니다.',
            },
        ],
    },
    {
        id: 'travel',
        categoryKey: 'travel.safe',
        label: '안전한 여행',
        shortLabel: '여행',
        hanja: '旅',
        badge: '순풍 · 무탈',
        cardGradient: 'linear-gradient(155deg, #D8ECFC 0%, #A7D1F5 58%, #75B1E6 100%)',
        cardBorder: '#4A8BC4',
        cardInk: '#12273D',
        cardSub: '#26496B',
        cardCtaBg: '#235E94',
        accentBg: 'bg-white/85',
        accentText: 'text-[#235E94]',
        placeholder: '예: 가족 여행 무사귀환, 맑은 날씨, 안전 출장',
        motif: 'voyage',
        palette: {
            bgStart: '#F0F7FD',
            bgMid: '#B9D8F2',
            bgEnd: '#5F93C2',
            ink: '#1A3147',
            accent: '#3B73A8',
            secondary: '#FFFDFB',
            seal: '#D6525E',
        },
        headline: '순풍 여행 부적',
        subline: 'SAFE VOYAGE · FAIR WIND',
        missions: [
            {
                title: '발걸음마다 따르는 순풍과 맑은 하늘',
                reasoning: '떠나는 길의 작은 긴장은 조용히 간직한 부적에 맡겨두세요. 가는 곳마다 좋은 날씨와 반가운 인연이 함께합니다.',
                doing: '출발 전 여권·지갑·필수품 한 번 확인하고 “가볍고 안전하게 다녀오자” 미소 짓기',
                telling: '마음속으로 “오가는 모든 길이 순조롭고 평안하다” 조용히 되뇌기',
                luckyHint: '여행 중 비행기나 숙소에서 조용히 열어보면 마음이 한결 편안해집니다.',
            },
            {
                title: '무탈한 여정과 행복한 귀환',
                reasoning: '서두르지 않는 한 걸음이 가장 안전하고 기억에 남는 여행을 만듭니다.',
                doing: '이동 중 잠깐 창밖 풍경을 바라보며 깊게 숨 한 번 들이마시기',
                telling: '마음속으로 “건강하고 즐겁게, 무사히 집으로 돌아온다” 다짐하기',
                luckyHint: '소중한 사람의 여행·출장 길에도 대신 품어주면 큰 안심이 됩니다.',
            },
        ],
    },
];

// 소중한 사람 대상 프로필
export const RECIPIENT_PROFILES = [
    { id: 'partner', label: '부부·연인', defaultName: '여보', suggestedTheme: 'wealth', placeholder: '예: 승진 기원, 안전운전, 일의 평안' },
    { id: 'child', label: '우리 아이', defaultName: '우리 아이', suggestedTheme: 'exam', placeholder: '예: 건강하게 자라기, 시험 합격, 좋은 친구' },
    { id: 'parents', label: '부모님', defaultName: '부모님', suggestedTheme: 'ward', placeholder: '예: 늘 건강하시기, 평안한 하루, 무탈 여행' },
    { id: 'friend', label: '친구', defaultName: '친구', suggestedTheme: 'romance', placeholder: '예: 원하는 이직 성공, 따뜻한 인연, 행복하기' },
    { id: 'acquaintance', label: '지인', defaultName: '소중한 분', suggestedTheme: 'travel', placeholder: '예: 프로젝트 잘 되길, 무사 출장, 조용한 응원' },
];

// 만세력 기반 오늘의 일진(천간·지지·오행)
const STEMS = [
    { kr: '갑', hanja: '甲', element: '목(木)', elemKey: 'wood', aura: '고요한 시작' },
    { kr: '을', hanja: '乙', element: '목(木)', elemKey: 'wood', aura: '유연한 회복' },
    { kr: '병', hanja: '丙', element: '화(火)', elemKey: 'fire', aura: '따뜻한 온기' },
    { kr: '정', hanja: '丁', element: '화(火)', elemKey: 'fire', aura: '섬세한 집중' },
    { kr: '무', hanja: '戊', element: '토(土)', elemKey: 'earth', aura: '단단한 중심' },
    { kr: '기', hanja: '己', element: '토(土)', elemKey: 'earth', aura: '차분한 결실' },
    { kr: '경', hanja: '庚', element: '금(金)', elemKey: 'metal', aura: '맑은 결단' },
    { kr: '신', hanja: '辛', element: '금(金)', elemKey: 'metal', aura: '정갈한 직관' },
    { kr: '임', hanja: '壬', element: '수(水)', elemKey: 'water', aura: '깊은 평온' },
    { kr: '계', hanja: '癸', element: '수(水)', elemKey: 'water', aura: '잔잔한 순리' },
];

const BRANCHES = [
    { kr: '자', hanja: '子', elemKey: 'water' }, { kr: '축', hanja: '丑', elemKey: 'earth' },
    { kr: '인', hanja: '寅', elemKey: 'wood' }, { kr: '묘', hanja: '卯', elemKey: 'wood' },
    { kr: '진', hanja: '辰', elemKey: 'earth' }, { kr: '사', hanja: '巳', elemKey: 'fire' },
    { kr: '오', hanja: '午', elemKey: 'fire' }, { kr: '미', hanja: '未', elemKey: 'earth' },
    { kr: '신', hanja: '申', elemKey: 'metal' }, { kr: '유', hanja: '酉', elemKey: 'metal' },
    { kr: '술', hanja: '戌', elemKey: 'earth' }, { kr: '해', hanja: '亥', elemKey: 'water' },
];

export const BIRTH_HOUR_OPTIONS = [
    { id: 'unknown', label: '시간 모름 (삼주 6글자)', branchIdx: null },
    { id: 'ja', label: '자시 (23:30 ~ 01:29)', branchIdx: 0 },
    { id: 'chuk', label: '축시 (01:30 ~ 03:29)', branchIdx: 1 },
    { id: 'in', label: '인시 (03:30 ~ 05:29)', branchIdx: 2 },
    { id: 'myo', label: '묘시 (05:30 ~ 07:29)', branchIdx: 3 },
    { id: 'jin', label: '진시 (07:30 ~ 09:29)', branchIdx: 4 },
    { id: 'sa', label: '사시 (09:30 ~ 11:29)', branchIdx: 5 },
    { id: 'o', label: '오시 (11:30 ~ 13:29)', branchIdx: 6 },
    { id: 'mi', label: '미시 (13:30 ~ 15:29)', branchIdx: 7 },
    { id: 'sin', label: '신시 (15:30 ~ 17:29)', branchIdx: 8 },
    { id: 'yu', label: '유시 (17:30 ~ 19:29)', branchIdx: 9 },
    { id: 'sul', label: '술시 (19:30 ~ 21:29)', branchIdx: 10 },
    { id: 'hae', label: '해시 (21:30 ~ 23:29)', branchIdx: 11 },
];

const ELEMENT_META = {
    wood: { label: '목(木)', meaning: '새로운 성장과 생기', advice: '부드러운 시작과 확장의 기운을 채워 간직했습니다.' },
    fire: { label: '화(火)', meaning: '따뜻한 빛과 활력', advice: '마음을 환하게 밝히는 온기와 추진력을 보완했습니다.' },
    earth: { label: '토(土)', meaning: '흔들리지 않는 중심', advice: '불안을 잠재우고 단단한 안정을 지키도록 보완했습니다.' },
    metal: { label: '금(金)', meaning: '맑은 결단과 결실', advice: '흐트러짐을 정리하고 좋은 결실이 맺히도록 보완했습니다.' },
    water: { label: '수(水)', meaning: '깊은 평온과 지혜', advice: '막힘없는 유연함과 고요한 통찰의 기운을 담았습니다.' },
};

// 실제 만세력 사주(년주·월주·일주·시주) 및 부족 오행(보완 기운) 산출
export const calculateSajuProfile = ({
    name = '',
    gender = 'female',
    calendarType = 'solar',
    birthYear = 1993,
    birthMonth = 5,
    birthDay = 15,
    birthHourId = 'unknown',
} = {}) => {
    const y = Number(birthYear) || 1993;
    const m = Math.max(1, Math.min(12, Number(birthMonth) || 1));
    const d = Math.max(1, Math.min(31, Number(birthDay) || 1));

    // 년주 (1984 = 甲子 기준)
    const yStemIdx = (((y - 4) % 10) + 10) % 10;
    const yBranchIdx = (((y - 4) % 12) + 12) % 12;

    // 월주 (년간 기반 오호둔법 근사)
    const mBranchIdx = (m + 1) % 12;
    const mStemIdx = ((yStemIdx % 5) * 2 + 2 + (m - 1)) % 10;

    // 일주 (1900-01-01 = 甲戌 기준)
    const baseUtc = Date.UTC(1900, 0, 1);
    const targetUtc = Date.UTC(y, m - 1, d);
    const diffDays = Math.floor((targetUtc - baseUtc) / 86400000);
    const dStemIdx = ((diffDays % 10) + 10) % 10;
    const dBranchIdx = (((diffDays + 10) % 12) + 12) % 12;

    // 시주 (선택)
    const hourOpt = BIRTH_HOUR_OPTIONS.find((h) => h.id === birthHourId) || BIRTH_HOUR_OPTIONS[0];
    let hStemIdx = null;
    let hBranchIdx = null;
    if (hourOpt.branchIdx !== null) {
        hBranchIdx = hourOpt.branchIdx;
        hStemIdx = ((dStemIdx % 5) * 2 + hBranchIdx) % 10;
    }

    // 오행 분포 집계
    const counts = { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 };
    const addPillar = (sIdx, bIdx) => {
        if (sIdx === null || bIdx === null) return;
        counts[STEMS[sIdx].elemKey] += 1;
        counts[BRANCHES[bIdx].elemKey] += 1;
    };
    addPillar(yStemIdx, yBranchIdx);
    addPillar(mStemIdx, mBranchIdx);
    addPillar(dStemIdx, dBranchIdx);
    addPillar(hStemIdx, hBranchIdx);

    // 가장 부족한 오행(보완 기운) 도출
    const orderedKeys = ['fire', 'wood', 'earth', 'water', 'metal'];
    let missingKey = orderedKeys[0];
    let minVal = Infinity;
    orderedKeys.forEach((k) => {
        if (counts[k] < minVal) {
            minVal = counts[k];
            missingKey = k;
        }
    });

    const yearPillar = `${STEMS[yStemIdx].kr}${BRANCHES[yBranchIdx].kr}(${STEMS[yStemIdx].hanja}${BRANCHES[yBranchIdx].hanja})`;
    const dayPillarKr = `${STEMS[dStemIdx].kr}${BRANCHES[dBranchIdx].kr}일주`;
    const dayPillarHanja = `${STEMS[dStemIdx].hanja}${BRANCHES[dBranchIdx].hanja}`;
    const hourPillar = hStemIdx !== null ? `${STEMS[hStemIdx].kr}${BRANCHES[hBranchIdx].kr}시` : '삼주(시간 미상)';
    const missing = ELEMENT_META[missingKey];

    // 60갑자 일주 인덱스 (0..59)
    const dayPillarIdx = (((diffDays + 10) % 60) + 60) % 60;

    // 출생 계절 (월령 4계절)
    let seasonKey = 'winter';
    let seasonLabel = '동(冬)';
    if (m >= 3 && m <= 5) {
        seasonKey = 'spring';
        seasonLabel = '춘(春)';
    } else if (m >= 6 && m <= 8) {
        seasonKey = 'summer';
        seasonLabel = '하(夏)';
    } else if (m >= 9 && m <= 11) {
        seasonKey = 'autumn';
        seasonLabel = '추(秋)';
    }

    return {
        name: (name || '').trim(),
        gender: gender === 'male' ? 'male' : 'female',
        genderLabel: gender === 'male' ? '남성' : '여성',
        calendarLabel: calendarType === 'lunar' ? '음력' : '양력',
        birthLabel: `${y}.${String(m).padStart(2, '0')}.${String(d).padStart(2, '0')}`,
        yearPillar,
        dayPillarKr,
        dayPillarHanja,
        dayStemIdx: dStemIdx,
        dayBranchIdx: dBranchIdx,
        dayPillarIdx,
        hourPillar,
        seasonKey,
        seasonLabel,
        missingKey,
        missingElement: missing.label,
        missingMeaning: missing.meaning,
        missingAdvice: missing.advice,
        counts,
    };
};

// 24절기(약 15일 주기) 산출 — 같은 절기 내 중복 차단, 새 절기가 열리면 새 기운의 고유 부적 발행
const SOLAR_TERMS = [
    { m: 1, d: 5, kr: '소한', hanja: '小寒' },
    { m: 1, d: 20, kr: '대한', hanja: '大寒' },
    { m: 2, d: 4, kr: '입춘', hanja: '立春' },
    { m: 2, d: 19, kr: '우수', hanja: '雨水' },
    { m: 3, d: 5, kr: '경칩', hanja: '驚蟄' },
    { m: 3, d: 20, kr: '춘분', hanja: '春分' },
    { m: 4, d: 4, kr: '청명', hanja: '清明' },
    { m: 4, d: 20, kr: '곡우', hanja: '穀雨' },
    { m: 5, d: 5, kr: '입하', hanja: '立夏' },
    { m: 5, d: 21, kr: '소만', hanja: '小滿' },
    { m: 6, d: 5, kr: '망종', hanja: '芒種' },
    { m: 6, d: 21, kr: '하지', hanja: '夏至' },
    { m: 7, d: 7, kr: '소서', hanja: '小暑' },
    { m: 7, d: 22, kr: '대서', hanja: '大暑' },
    { m: 8, d: 7, kr: '입추', hanja: '立秋' },
    { m: 8, d: 23, kr: '처서', hanja: '處暑' },
    { m: 9, d: 7, kr: '백로', hanja: '白露' },
    { m: 9, d: 22, kr: '추분', hanja: '秋分' },
    { m: 10, d: 8, kr: '한로', hanja: '寒露' },
    { m: 10, d: 23, kr: '상강', hanja: '霜降' },
    { m: 11, d: 7, kr: '입동', hanja: '立冬' },
    { m: 11, d: 22, kr: '소설', hanja: '小雪' },
    { m: 12, d: 7, kr: '대설', hanja: '大雪' },
    { m: 12, d: 21, kr: '동지', hanja: '冬至' },
];

export const getCurrentSolarTerm = (date = new Date()) => {
    const y = date.getFullYear();
    const md = (date.getMonth() + 1) * 100 + date.getDate();
    let idx = 23; // 1월 1~4일은 전년도 동지(23)
    let termYear = y;
    if (md < SOLAR_TERMS[0].m * 100 + SOLAR_TERMS[0].d) {
        idx = 23;
        termYear = y - 1;
    } else {
        for (let i = SOLAR_TERMS.length - 1; i >= 0; i--) {
            if (md >= SOLAR_TERMS[i].m * 100 + SOLAR_TERMS[i].d) {
                idx = i;
                break;
            }
        }
    }
    const cur = SOLAR_TERMS[idx];
    const nextIdx = (idx + 1) % 24;
    const next = SOLAR_TERMS[nextIdx];
    const nextYear = nextIdx === 0 && idx === 23 && termYear === y ? y + 1 : y;
    const nextDate = new Date(nextYear, next.m - 1, next.d);
    const curMidnight = new Date(y, date.getMonth(), date.getDate());
    const daysUntilNext = Math.max(1, Math.round((nextDate - curMidnight) / 86400000));

    return {
        idx,
        key: `${termYear}-T${String(idx + 1).padStart(2, '0')}`,
        kr: cur.kr,
        hanja: cur.hanja,
        nextKr: next.kr,
        nextDateLabel: `${String(next.m).padStart(2, '0')}.${String(next.d).padStart(2, '0')}`,
        daysUntilNext,
    };
};

// 1,440,000종 고유 도안 모수: 5(주제) × 5(보완오행) × 60(사주 일주) × 4(출생 계절) × 2(성별) × 2(본인/선물) × 60(오늘 일진)
export const TOTAL_DESIGN_POOL = 1440000;

const ELEMENT_ORDER = ['wood', 'fire', 'earth', 'metal', 'water'];
const SEASON_ORDER = ['spring', 'summer', 'autumn', 'winter'];

export const getTomorrowIljin = (date = new Date()) => {
    const tomorrow = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
    return getTodayIljin(tomorrow);
};

export const computeDesignCode = ({ situationId = 'ward', sajuProfile = null, isForOther = false, iljin = null } = {}) => {
    const todayIljin = iljin || getTodayIljin();
    const themeIdx = Math.max(0, SITUATION_CHIPS.findIndex((c) => c.id === situationId));
    const elemIdx = Math.max(0, ELEMENT_ORDER.indexOf(sajuProfile?.missingKey || 'wood'));
    const pillarIdx = typeof sajuProfile?.dayPillarIdx === 'number' ? sajuProfile.dayPillarIdx % 60 : 0;
    const seasonIdx = Math.max(0, SEASON_ORDER.indexOf(sajuProfile?.seasonKey || 'spring'));
    const genderIdx = sajuProfile?.gender === 'male' ? 1 : 0;
    const modeIdx = isForOther ? 1 : 0;
    const iljinIdx = typeof todayIljin?.cycleIdx === 'number' ? todayIljin.cycleIdx % 60 : 0;

    // 0 .. 1,439,999 -> 1 .. 1,440,000
    const raw =
        (((((themeIdx * 5 + elemIdx) * 60 + pillarIdx) * 4 + seasonIdx) * 2 + genderIdx) * 2 + modeIdx) * 60 + iljinIdx;
    const number = (raw % TOTAL_DESIGN_POOL) + 1;
    const padded = String(number).padStart(7, '0');
    return {
        number,
        total: TOTAL_DESIGN_POOL,
        label: `No.${padded}`,
        fullLabel: `No.${padded} / 1,440,000`,
        iljin: todayIljin,
    };
};

// 일진(하루 1장) 단위 중복 발행 완전 차단용 고유 지문
export const buildTalismanFingerprint = ({ situationId = 'ward', sajuForm = null, targetMode = 'self', iljin = null } = {}) => {
    if (!sajuForm) return '';
    const todayIljin = iljin || getTodayIljin();
    const normName = (sajuForm.name || '').trim().replace(/\s+/g, '').toLowerCase();
    const y = Number(sajuForm.birthYear) || 1993;
    const m = Number(sajuForm.birthMonth) || 1;
    const d = Number(sajuForm.birthDay) || 1;
    const g = sajuForm.gender === 'male' ? 'male' : 'female';
    const h = sajuForm.birthHourId || 'unknown';
    return `${situationId}|${targetMode}|${normName}|${g}|${y}-${m}-${d}|${h}|${todayIljin.dateLabel}`;
};

// 동일 지문에 대해 일관된 확정 고유 시리얼 번호 생성 (비로그인 반복 클릭 시 번호 튐 방지)
export const generateDeterministicSerial = (fingerprint = '', date = new Date()) => {
    const yy = String(date.getFullYear()).slice(-2);
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    let h = 2166136261;
    for (let i = 0; i < fingerprint.length; i++) {
        h ^= fingerprint.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    const code = String((Math.abs(h) % 9000) + 1000);
    return `THE-${yy}${mm}${dd}-${code}`;
};

export const getTodayIljin = (date = new Date()) => {
    const baseUtc = Date.UTC(1900, 0, 1);
    const curUtc = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
    const diffDays = Math.floor((curUtc - baseUtc) / 86400000);
    const stemIdx = ((diffDays % 10) + 10) % 10;
    const branchIdx = (((diffDays + 10) % 12) + 12) % 12;
    const stem = STEMS[stemIdx];
    const branch = BRANCHES[branchIdx];
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');

    return {
        dateLabel: `${yyyy}.${mm}.${dd}`,
        nameKr: `${stem.kr}${branch.kr}일`,
        hanja: `${stem.hanja}${branch.hanja}`,
        cycleIdx: (((diffDays + 10) % 60) + 60) % 60,
        element: stem.element,
        aura: stem.aura,
        seed: `${yyyy}${mm}${dd}-${stemIdx}-${branchIdx}`,
    };
};

// 발효(숙성) 단계 계산 — 비공개로 품고 조용히 확인할수록 기운이 깊어짐
export const getFermentationStage = (peekDays = 1) => {
    if (peekDays >= 7) {
        return { day: peekDays, label: '온전한 발효', percent: 100, note: '7일간 비공개로 품어 기운이 온전히 자리 잡았습니다.' };
    }
    if (peekDays >= 3) {
        return { day: peekDays, label: '기운 숙성 중', percent: Math.round((peekDays / 7) * 100), note: '외부 노출 없이 고요히 기운이 깊어지고 있습니다.' };
    }
    return { day: Math.max(1, peekDays), label: '간직 · 발효 시작', percent: Math.max(15, Math.round((peekDays / 7) * 100)), note: '남에게 보이지 않고 나만 조용히 확인할수록 효능이 발효됩니다.' };
};

export const generateSerialNumber = (date = new Date()) => {
    const yy = String(date.getFullYear()).slice(-2);
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    const rand = String(Math.floor(100 + Math.random() * 900));
    return `SEAL-${yy}${mm}${dd}-${rand}`;
};

export const pickSituationMission = (situationId, keyword = '') => {
    const chip = SITUATION_CHIPS.find((c) => c.id === situationId) || SITUATION_CHIPS[0];
    const hash = Array.from(`${situationId}:${keyword}:${getTodayIljin().seed}`).reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    return chip.missions[hash % chip.missions.length];
};

// --- Admin 페이지 호환용 Wish Tree 유지 ---
export const DEFAULT_WISH_TREE = {
    wealth: {
        id: 'wealth',
        label: '재물과 흐름 (Wealth)',
        icon: '富',
        color: 'text-yellow-400',
        visual: { concept: '모란 풍요', bgGradient: ['#23201B', '#363026', '#181512'], accent: '#D9BC84' },
        items: [
            { id: 'business', label: '사업/거래 (Business)', desc: '안정, 성사' },
            { id: 'asset', label: '재물 흐름 (Asset)', desc: '풍요, 절제' },
            { id: 'career', label: '직장/커리어 (Career)', desc: '평온, 인정' }
        ]
    },
    relationship: {
        id: 'relationship',
        label: '좋은 인연 (Harmony)',
        icon: '緣',
        color: 'text-pink-400',
        visual: { concept: '홍실 인연', bgGradient: ['#311D21', '#4A2B31', '#211316'], accent: '#DFC394' },
        items: [
            { id: 'love', label: '따뜻한 인연 (Love)', desc: '조화, 신뢰' },
            { id: 'social', label: '귀인/조력 (Network)', desc: '든든한 곁' }
        ]
    },
    health: {
        id: 'health',
        label: '마음의 평온 (Serenity)',
        icon: '安',
        color: 'text-green-400',
        visual: { concept: '평온 수호', bgGradient: ['#1D332D', '#274C43', '#14241F'], accent: '#D4B886' },
        items: [
            { id: 'mind', label: '액막이/안정 (Mind)', desc: '평정심, 수호' },
            { id: 'energy', label: '회복/휴식 (Rest)', desc: '숙면, 회복' }
        ]
    },
    achievement: {
        id: 'achievement',
        label: '집중과 성취 (Focus)',
        icon: '成',
        color: 'text-blue-400',
        visual: { concept: '등용 성취', bgGradient: ['#182430', '#24384A', '#101820'], accent: '#D4B886' },
        items: [
            { id: 'exam', label: '시험/합격 (Exam)', desc: '몰입, 성취' },
            { id: 'fame', label: '목표 달성 (Goal)', desc: '꾸준함, 완성' }
        ]
    },
};

const STORAGE_KEY = 'GAEWOON_WISH_TREE_V2';

export const getActiveWishTree = () => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) return JSON.parse(stored);
    } catch (e) {
        console.error('Failed to load wish tree', e);
    }
    return DEFAULT_WISH_TREE;
};

export const saveWishTree = (newTree) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newTree));
        window.dispatchEvent(new Event('wishTreeUpdated'));
    } catch (e) {
        console.error('Failed to save wish tree', e);
    }
};

export const resetWishTree = () => {
    localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new Event('wishTreeUpdated'));
};
