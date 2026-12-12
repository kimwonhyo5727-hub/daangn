// Sample Local Database representing Daangn (daangn.com/kr/) Regional Advertisers
const SAMPLE_ADVERTISERS = [
  {
    id: "biz-01",
    name: "정자 스튜디오 아우라 필라테스",
    region: "성남시 분당구 정자동",
    district: "분당구",
    category: "필라테스·체형교정",
    tagline: "1:1 기구 필라테스 전문 | 정자역 도보 3분 | 체형분석 무료 체험",
    adStatus: "피드 광고 집행중 (3개월차)",
    regulars: 318,
    reviewCount: 74,
    rating: 4.9,
    responseRate: "96% (평균 8분 이내)",
    estimatedBudget: "월 45~60만원",
    searchKeywordUrl: "https://www.daangn.com/kr/search/%EC%A0%95%EC%9E%90%EB%8F%99%20%ED%95%84%EB%9D%BC%ED%85%8C%EC%8A%A4/",
    placements: [
      { channel: "홈 피드 네이티브 광고", radius: "정자동 반경 2.5km", status: "활성", ctr: "2.4%" },
      { channel: "동네생활 게시판 상단 배너", radius: "분당구 전체", status: "활성", ctr: "1.8%" },
      { channel: "비즈프로필 소식 쿠폰 노출", radius: "단골 대상", status: "비활성", ctr: "-" }
    ],
    monthlyMetrics: {
      labels: ["8월", "9월", "10월", "11월", "12월"],
      impressions: [12400, 15800, 19200, 17500, 21400],
      ctr: [2.8, 2.6, 2.3, 1.9, 1.8]
    },
    adHistory: [
      { date: "2026-12-01", title: "연말연시 다이어트 1:1 체험권 3만원 이벤트", note: "동일 소재 4주 연속 노출로 클릭률(CTR) 소폭 하락세" },
      { date: "2026-10-15", title: "가을 체형교정 10회 패키지 할인 프로모션", note: "채팅 문의 42건 발생, 단골 65명 신규 유입" },
      { date: "2026-09-02", title: "비즈프로필 개설 및 첫 당근 피드 광고 시작", note: "초기 반경 1.5km 설정 후 2.5km로 확장" }
    ],
    sentiment: {
      positive: ["강사님 티칭 꼼꼼함", "기구 청결도 최상", "체형 교정 효과", "역세권 접근성"],
      questions: ["1:1 회당 정확한 가격 문의", "주말/야간 타임 잔여석", "주차 지원 여부"],
      painpoints: ["가격표 미공개로 채팅 이탈 발생", "타겟 반경 과확장으로 원거리 문의 혼재", "단골 쿠폰 리타겟팅 미활용"]
    },
    reviews: [
      { author: "정자동맘", type: "단골후기", sentiment: "positive", text: "거북목 때문에 등록했는데 5회 만에 어깨 통증이 확 줄었어요. 시설도 너무 깔끔합니다!" },
      { author: "분당러너", type: "광고댓글", sentiment: "question", text: "1:1 세션 10회 기준 금액대가 어떻게 되나요? 직장인이라 저녁 8시 이후 수업도 가능한지 궁금합니다." },
      { author: "수내동주민", type: "일반후기", sentiment: "negative", text: "수업 퀄리티는 좋은데 건물 주차가 1시간만 무료라 조금 아쉽고, 처음에 가격 안내가 안 나와 있어서 문의하기 번거로웠어요." }
    ]
  },
  {
    id: "biz-02",
    name: "온기디자인 홈인테리어",
    region: "서울시 강남구 역삼동",
    district: "강남구",
    category: "인테리어·부분시공",
    tagline: "강남·서초 20~40평대 아파트 리모델링 & 주방·욕실 부분시공 전문",
    adStatus: "전문가 찾기 + 피드 광고",
    regulars: 194,
    reviewCount: 51,
    rating: 4.8,
    responseRate: "89% (평균 24분 이내)",
    estimatedBudget: "월 90~130만원",
    searchKeywordUrl: "https://www.daangn.com/kr/search/%EC%97%AD%EC%82%BC%EB%8F%99%20%EC%9D%B8%ED%85%8C%EB%A6%AC%EC%96%B4/",
    placements: [
      { channel: "당근 전문가/동네업체 검색 상단", radius: "강남구·서초구", status: "활성", ctr: "3.9%" },
      { channel: "홈 피드 시공사례 카드 광고", radius: "역삼·도곡·대치 3km", status: "활성", ctr: "2.1%" }
    ],
    monthlyMetrics: {
      labels: ["8월", "9월", "10월", "11월", "12월"],
      impressions: [18000, 22000, 26500, 29000, 31000],
      ctr: [3.1, 3.3, 3.5, 3.2, 3.0]
    },
    adHistory: [
      { date: "2026-11-20", title: "겨울철 단열 샷시 및 욕실 올수리 무료 실측", note: "비포/애프터 사진 5장 슬라이드 소재 적용 후 저장 수 급증" },
      { date: "2026-09-10", title: "역삼 래미안 32평 전체 리모델링 포트폴리오 소식", note: "단골찜 48건 기록, 고단가 견적 문의 9건 성사" }
    ],
    sentiment: {
      positive: ["추가금 없는 투명 견적", "A/S 사후관리 철저", "감각적인 톤앤매너"],
      questions: ["부분 시공(욕실/싱크대)만 가능한지", "실측 방문 무료 여부", "시공 소요 기간"],
      painpoints: ["견적 문의 폭주 시간대 응답 지연", "부분 시공 가능 여부가 광고 첫 화면에 불명확", "시공 후기 사진 대비 동영상 콘텐츠 부재"]
    },
    reviews: [
      { author: "도곡동입주민", type: "단골후기", sentiment: "positive", text: "여러 업체 견적 받아봤는데 가장 합리적이고 공사 중간중간 사진으로 브리핑해주셔서 믿음이 갔습니다." },
      { author: "역삼초학부모", type: "광고댓글", sentiment: "question", text: "전체 수리 말고 안방 화장실이랑 중문만 따로 시공해도 방문 실측 가능할까요?" },
      { author: "대치동주민", type: "일반후기", sentiment: "negative", text: "결과물은 대만족인데 처음 채팅 문의드렸을 때 반나절 뒤에 답장이 와서 다른 곳 갈 뻔했네요." }
    ]
  },
  {
    id: "biz-03",
    name: "메종드오븐 연남 베이커리카페",
    region: "서울시 마포구 연남동",
    district: "마포구",
    category: "카페·베이커리",
    tagline: "매일 아침 굽는 프랑스 발효버터 소금빵 & 수제 케이크 예약",
    adStatus: "소식 홍보 + 쿠폰 광고",
    regulars: 842,
    reviewCount: 215,
    rating: 4.9,
    responseRate: "98% (평균 4분 이내)",
    estimatedBudget: "월 25~35만원",
    searchKeywordUrl: "https://www.daangn.com/kr/search/%EC%97%B0%EB%82%A8%EB%8F%99%20%EB%B2%A0%EC%9D%B4%EC%BB%A4%EB%A6%AC/",
    placements: [
      { channel: "동네지도 주변 맛집 추천", radius: "연남·연희·동교 1.5km", status: "활성", ctr: "4.6%" },
      { channel: "단골 전용 아메리카노 1+1 쿠폰", radius: "연남동 반경 1km", status: "활성", ctr: "6.2%" }
    ],
    monthlyMetrics: {
      labels: ["8월", "9월", "10월", "11월", "12월"],
      impressions: [9500, 11200, 13800, 16400, 22500],
      ctr: [4.2, 4.5, 4.8, 5.1, 5.7]
    },
    adHistory: [
      { date: "2026-12-03", title: "크리스마스 홀케이크 사전예약 15% 얼리버드", note: "당근 채팅 예약 주문 3일 만에 60건 돌파" },
      { date: "2026-10-01", title: "오후 3시 소금빵 갓 나오는 시간 알림 소식", note: "평일 오후 유휴 시간대 매장 방문객 35% 증가" }
    ],
    sentiment: {
      positive: ["소금빵 겉바속촉 인생맛집", "사장님 친절함", "홀케이크 디자인 예쁨"],
      questions: ["빵 나오는 시간표", "당일 홀케이크 픽업 가능 여부", "단체 답례품 주문"],
      painpoints: ["주말 오후 품절 안내 늦어 헛걸음 불만", "오전 시간대 대비 평일 저녁 재고 소진 광고 미활용"]
    },
    reviews: [
      { author: "연트럴산책", type: "단골후기", sentiment: "positive", text: "당근 쿠폰 보고 들렀다가 단골 됐어요! 버터 풍미가 진짜 미쳤습니다." },
      { author: "홍대직장인", type: "일반후기", sentiment: "negative", text: "토요일 4시에 갔더니 소금빵이 다 품절이었어요 ㅠㅠ 당근 소식에 품절 공지 올려주시면 좋겠어요." }
    ]
  },
  {
    id: "biz-04",
    name: "광교 에듀코어 수학·코딩학원",
    region: "수원시 영통구 이의동",
    district: "수원시",
    category: "입시·코딩학원",
    tagline: "초·중등 사고력 수학 & 파이썬·정보올림피아드 소수정예 원장 직강",
    adStatus: "피드 광고 집행중 (1개월차)",
    regulars: 87,
    reviewCount: 19,
    rating: 4.8,
    responseRate: "92% (평균 15분 이내)",
    estimatedBudget: "월 50~70만원",
    searchKeywordUrl: "https://www.daangn.com/kr/search/%EA%B4%91%EA%B5%90%20%EC%88%98%ED%95%99%ED%95%99%EC%9B%90/",
    placements: [
      { channel: "홈 피드 학부모 타겟 광고", radius: "이의동·원천동 2.5km", status: "활성", ctr: "1.6%" }
    ],
    monthlyMetrics: {
      labels: ["8월", "9월", "10월", "11월", "12월"],
      impressions: [4200, 5100, 6800, 11500, 14900],
      ctr: [1.5, 1.6, 1.7, 1.6, 1.6]
    },
    adHistory: [
      { date: "2026-11-25", title: "겨울방학 특강 진단평가 무료 신청 모집", note: "노출 대비 클릭률(1.6%) 정체 - 텍스트 위주 썸네일 한계" }
    ],
    sentiment: {
      positive: ["원장님 꼼꼼한 오답 관리", "소수정예 밀착 케어", "셔틀버스 운행"],
      questions: ["초등 고학년 레벨테스트 일정", "수강료 및 교재비 안내", "셔틀 노선"],
      painpoints: ["광고 이미지가 텍스트 위주라 시선 주목도 낮음", "단골 수(87명) 부족으로 신뢰도(사회적 증거) 약함", "학부모 후기 이벤트 부재"]
    },
    reviews: [
      { author: "광교웰빙맘", type: "단골후기", sentiment: "positive", text: "아이가 수학을 싫어했는데 원장님이 개념부터 차근차근 잡아주셔서 이번 기말고사 95점 받았어요." },
      { author: "이의동학부모", type: "광고댓글", sentiment: "question", text: "초5 아이 레벨테스트 신청하려면 어떻게 해야 하나요? 셔틀이 자연앤힐스테이트 쪽도 오나요?" }
    ]
  },
  {
    id: "biz-05",
    name: "서현 서울미소플란트치과",
    region: "성남시 분당구 서현동",
    district: "분당구",
    category: "병의원·치과",
    tagline: "과잉진료 없는 보존치료 중심 | 야간진료 화·목 20시까지 | 서현역 5번출구",
    adStatus: "동네업체 검색 + 피드 광고",
    regulars: 412,
    reviewCount: 128,
    rating: 4.9,
    responseRate: "95% (평균 10분 이내)",
    estimatedBudget: "월 120~150만원",
    searchKeywordUrl: "https://www.daangn.com/kr/search/%EC%84%9C%ED%98%84%EB%8F%99%20%EC%B9%98%EA%B3%BC/",
    placements: [
      { channel: "동네업체 병원/치과 카테고리 상단", radius: "분당구 전체", status: "활성", ctr: "3.4%" },
      { channel: "홈 피드 지역 주민 건강정보 광고", radius: "서현·수내·이매 3km", status: "활성", ctr: "2.5%" }
    ],
    monthlyMetrics: {
      labels: ["8월", "9월", "10월", "11월", "12월"],
      impressions: [24000, 26500, 28000, 30500, 33200],
      ctr: [2.4, 2.5, 2.5, 2.6, 2.5]
    },
    adHistory: [
      { date: "2026-11-15", title: "연말 스케일링 건강보험 적용 안내 소식", note: "단골 대상 소식 발송으로 내원 예약 54건 달성" }
    ],
    sentiment: {
      positive: ["과잉진료 전혀 없음", "안 아프게 마취 잘함", "야간진료 편리"],
      questions: ["당일 사랑니 발치 가능 여부", "임플란트 보증기간", "토요일 점심시간"],
      painpoints: ["의료법 심의 고려한 콘텐츠 기획 리소스 부족", "신규 유입 대비 기존 환자 재내원 알림 자동화 필요"]
    },
    reviews: [
      { author: "서현직장인", type: "단골후기", sentiment: "positive", text: "다른 치과에서 임플란트 2개 하라고 했는데 여기서는 신경치료로 살려주셨어요. 진짜 양심 치과입니다." },
      { author: "이매동주민", type: "광고댓글", sentiment: "question", text: "매복 사랑니도 당일 발치 가능한가요? 화요일 저녁 7시쯤 예약하고 싶습니다." }
    ]
  }
];

// State Management
let advertisers = JSON.parse(localStorage.getItem('daangn_advertisers_db')) || SAMPLE_ADVERTISERS;
let searchHistory = JSON.parse(localStorage.getItem('daangn_search_history')) || ["정자동 필라테스", "역삼동 인테리어", "연남동 베이커리"];
let selectedBizId = advertisers[0].id;
let exposureChartInstance = null;

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  renderSearchHistory();
  renderAdvertiserList(advertisers);
  selectAdvertiser(selectedBizId);
});

// Search & Filter Logic
function handleSearch() {
  const query = document.getElementById('search-input').value.trim();
  const region = document.getElementById('region-filter').value;

  if (query && !searchHistory.includes(query)) {
    searchHistory.unshift(query);
    if (searchHistory.length > 6) searchHistory.pop();
    localStorage.setItem('daangn_search_history', JSON.stringify(searchHistory));
    renderSearchHistory();
  }

  const filtered = advertisers.filter(biz => {
    const matchesRegion = region === 'ALL' || biz.district === region || biz.region.includes(region);
    const qLower = query.toLowerCase();
    const matchesQuery = !qLower ||
      biz.name.toLowerCase().includes(qLower) ||
      biz.category.toLowerCase().includes(qLower) ||
      biz.region.toLowerCase().includes(qLower) ||
      biz.tagline.toLowerCase().includes(qLower);
    return matchesRegion && matchesQuery;
  });

  renderAdvertiserList(filtered);
  if (filtered.length > 0 && !filtered.some(b => b.id === selectedBizId)) {
    selectAdvertiser(filtered[0].id);
  }
}

function quickFilter(keyword) {
  document.getElementById('search-input').value = keyword;
  handleSearch();
}

function renderSearchHistory() {
  const container = document.getElementById('search-history-list');
  if (searchHistory.length === 0) {
    container.innerHTML = `<span class="text-xs text-slate-400">없음</span>`;
    return;
  }
  container.innerHTML = searchHistory.map((item, idx) => `
    <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-medium whitespace-nowrap">
      <button onclick="quickFilter('${item.replace(/'/g, "\'")}')" class="hover:underline">${item}</button>
      <button onclick="removeHistory(${idx})" class="text-orange-400 hover:text-orange-700 ml-0.5">×</button>
    </span>
  `).join('');
}

function removeHistory(idx) {
  searchHistory.splice(idx, 1);
  localStorage.setItem('daangn_search_history', JSON.stringify(searchHistory));
  renderSearchHistory();
}

// Render Left List
function renderAdvertiserList(list) {
  const container = document.getElementById('advertiser-list');
  document.getElementById('result-count').textContent = list.length;

  if (list.length === 0) {
    container.innerHTML = `
      <div class="bg-white rounded-2xl border border-dashed border-slate-300 p-6 text-center space-y-3">
        <div class="text-2xl">🔍</div>
        <div class="text-sm font-bold text-slate-700">일치하는 샘플 광고 업체가 없습니다</div>
        <p class="text-xs text-slate-500">당근(daangn.com/kr/)에서 직접 확인한 업체 데이터를 입력하여 즉시 분석해보세요.</p>
        <button onclick="openCustomInputModal()" class="px-4 py-2 rounded-lg daangn-gradient text-white text-xs font-bold">
          ✍️ 업체 데이터 직접 등록하기
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = list.map(biz => {
    const isSelected = biz.id === selectedBizId;
    return `
      <div onclick="selectAdvertiser('${biz.id}')"
           class="cursor-pointer rounded-2xl p-4 transition border ${isSelected ? 'bg-orange-50/70 border-orange-500 shadow-sm' : 'bg-white border-slate-200 hover:border-orange-300'}">
        <div class="flex items-start justify-between gap-2">
          <div>
            <span class="text-[11px] font-bold text-orange-600">${biz.category}</span>
            <h3 class="text-base font-extrabold text-slate-900 mt-0.5">${biz.name}</h3>
          </div>
          <span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-emerald-100 text-emerald-800 whitespace-nowrap">
            광고중
          </span>
        </div>
        <p class="text-xs text-slate-500 mt-1">📍 ${biz.region}</p>
        <p class="text-xs text-slate-600 mt-2 line-clamp-1">${biz.tagline}</p>
        <div class="flex items-center justify-between mt-3 pt-2.5 border-t border-slate-100 text-[11px] text-slate-500 font-medium">
          <span>단골 <strong class="text-slate-800">${biz.regulars}</strong> · 후기 <strong class="text-slate-800">${biz.reviewCount}</strong></span>
          <span class="text-orange-600 font-bold">${biz.estimatedBudget}</span>
        </div>
      </div>
    `;
  }).join('');
}

// Select Advertiser & Populate Right Dashboard
function selectAdvertiser(id) {
  selectedBizId = id;
  const biz = advertisers.find(b => b.id === id);
  if (!biz) return;

  // Re-render list highlight
  handleSearchHighlightOnly();

  // Header & Metrics
  document.getElementById('detail-category').textContent = biz.category;
  document.getElementById('detail-region').textContent = `📍 ${biz.region}`;
  document.getElementById('detail-ad-badge').textContent = biz.adStatus;
  document.getElementById('detail-name').textContent = biz.name;
  document.getElementById('detail-tagline').textContent = biz.tagline;
  document.getElementById('detail-daangn-link').href = biz.searchKeywordUrl || `https://www.daangn.com/kr/search/${encodeURIComponent(biz.name)}/`;

  document.getElementById('metric-regulars').textContent = `${biz.regulars.toLocaleString()}명`;
  document.getElementById('metric-reviews').textContent = `${biz.reviewCount}개 (★${biz.rating})`;
  document.getElementById('metric-response').textContent = biz.responseRate;
  document.getElementById('metric-budget').textContent = biz.estimatedBudget;

  // Tab 1: Placements & History
  document.getElementById('exposure-placements').innerHTML = biz.placements.map(p => `
    <div class="p-3 rounded-xl border border-slate-200 bg-slate-50/60 flex items-center justify-between gap-2">
      <div>
        <div class="text-xs font-bold text-slate-800">${p.channel}</div>
        <div class="text-[11px] text-slate-500 mt-0.5">타겟 반경: ${p.radius}</div>
      </div>
      <div class="text-right">
        <span class="px-2 py-0.5 rounded text-[11px] font-bold ${p.status === '활성' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'}">${p.status}</span>
        <div class="text-[11px] font-semibold text-slate-600 mt-0.5">CTR ${p.ctr}</div>
      </div>
    </div>
  `).join('');

  document.getElementById('ad-history-timeline').innerHTML = biz.adHistory.map(h => `
    <div class="relative">
      <span class="w-2.5 h-2.5 rounded-full bg-orange-500 absolute -left-[21px] top-1.5 ring-4 ring-white"></span>
      <div class="text-[11px] font-bold text-orange-600">${h.date}</div>
      <div class="text-xs font-bold text-slate-800 mt-0.5">${h.title}</div>
      <p class="text-xs text-slate-600 mt-0.5">${h.note}</p>
    </div>
  `).join('');

  renderExposureChart(biz.monthlyMetrics);

  // Tab 2: Reviews & Sentiment
  document.getElementById('sentiment-positive').innerHTML = biz.sentiment.positive.map(k =>
    `<span class="px-2 py-1 rounded-md bg-white border border-emerald-200 text-emerald-800 text-xs font-semibold">${k}</span>`
  ).join('');
  document.getElementById('sentiment-questions').innerHTML = biz.sentiment.questions.map(k =>
    `<span class="px-2 py-1 rounded-md bg-white border border-amber-200 text-amber-800 text-xs font-semibold">${k}</span>`
  ).join('');
  document.getElementById('sentiment-painpoints').innerHTML = biz.sentiment.painpoints.map(k =>
    `<span class="px-2 py-1 rounded-md bg-white border border-rose-200 text-rose-800 text-xs font-semibold">${k}</span>`
  ).join('');

  document.getElementById('reviews-list').innerHTML = biz.reviews.map(r => {
    const badgeColor = r.sentiment === 'positive' ? 'bg-emerald-100 text-emerald-700' :
                       r.sentiment === 'question' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700';
    return `
      <div class="p-3.5 rounded-xl border border-slate-200 bg-white space-y-1.5">
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold text-slate-800">${r.author}</span>
          <span class="px-2 py-0.5 rounded text-[11px] font-bold ${badgeColor}">${r.type}</span>
        </div>
        <p class="text-xs text-slate-700 leading-relaxed">"${r.text}"</p>
      </div>
    `;
  }).join('');

  // Tab 3: Generate Default Strategy
  generateAIStrategy();
}

function handleSearchHighlightOnly() {
  const query = document.getElementById('search-input').value.trim().toLowerCase();
  const region = document.getElementById('region-filter').value;
  const filtered = advertisers.filter(biz => {
    const matchesRegion = region === 'ALL' || biz.district === region || biz.region.includes(region);
    const matchesQuery = !query ||
      biz.name.toLowerCase().includes(query) ||
      biz.category.toLowerCase().includes(query) ||
      biz.region.toLowerCase().includes(query) ||
      biz.tagline.toLowerCase().includes(query);
    return matchesRegion && matchesQuery;
  });
  renderAdvertiserList(filtered);
}

// Render Chart.js
function renderExposureChart(metrics) {
  const ctx = document.getElementById('exposureChart').getContext('2d');
  if (exposureChartInstance) {
    exposureChartInstance.destroy();
  }
  exposureChartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: metrics.labels,
      datasets: [
        {
          label: '월간 노출수',
          data: metrics.impressions,
          backgroundColor: 'rgba(255, 111, 15, 0.75)',
          borderRadius: 6,
          yAxisID: 'y'
        },
        {
          label: '클릭률 CTR (%)',
          data: metrics.ctr,
          type: 'line',
          borderColor: '#0F172A',
          backgroundColor: '#0F172A',
          tension: 0.3,
          yAxisID: 'y1'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { font: { size: 11 } } }
      },
      scales: {
        y: { type: 'linear', position: 'left', ticks: { font: { size: 10 } } },
        y1: { type: 'linear', position: 'right', grid: { drawOnChartArea: false }, ticks: { font: { size: 10 } } }
      }
    }
  });
}

// Switch Tabs
function switchTab(tabName) {
  ['exposure', 'reviews', 'strategy'].forEach(t => {
    document.getElementById(`tab-content-${t}`).classList.add('hidden');
    const btn = document.getElementById(`tab-btn-${t}`);
    btn.classList.remove('border-orange-500', 'text-orange-600', 'bg-white');
    btn.classList.add('border-transparent', 'text-slate-500');
  });
  document.getElementById(`tab-content-${tabName}`).classList.remove('hidden');
  const activeBtn = document.getElementById(`tab-btn-${tabName}`);
  activeBtn.classList.add('border-orange-500', 'text-orange-600', 'bg-white');
  activeBtn.classList.remove('border-transparent', 'text-slate-500');
}

// Generate B2B Sales Strategy (Gemini API + Smart Local Fallback)
async function generateAIStrategy() {
  const biz = advertisers.find(b => b.id === selectedBizId);
  if (!biz) return;

  const goal = document.getElementById('sales-goal-select').value;
  const outputDiv = document.getElementById('strategy-output');
  const btn = document.getElementById('generate-strategy-btn');
  const apiKey = localStorage.getItem('gemini_api_key');

  btn.disabled = true;
  btn.textContent = "⏳ 분석 생성 중...";

  if (apiKey) {
    try {
      const prompt = `당신은 대한민국 로컬 마케팅(당근 비즈프로필/지역광고) B2B 영업 전문가입니다.
다음 당근 광고주 데이터를 분석하여 우리 마케팅 대행사/솔루션의 광고 고객으로 유치하기 위한 실전 영업 전략과 아웃바운드 스크립트를 작성하세요.

- 업체명: ${biz.name} (${biz.region}, ${biz.category})
- 현재 광고 상태: ${biz.adStatus} / 추정 예산: ${biz.estimatedBudget}
- 단골 수: ${biz.regulars}명 / 후기: ${biz.reviewCount}개 / 응답률: ${biz.responseRate}
- 주요 페인포인트(약점): ${biz.sentiment.painpoints.join(', ')}
- 반복 문의사항: ${biz.sentiment.questions.join(', ')}
- 영업 목표: ${goal}

아래 JSON 형식으로만 응답하세요:
{
  "hooks": ["핵심 공략 포인트 1", "핵심 공략 포인트 2", "핵심 공략 포인트 3"],
  "improvements": ["광고 소재/타겟 개선 제안 1", "개선 제안 2"],
  "chatScript": "당근채팅 또는 전화 첫 연락 실전 스크립트 (구체적인 수치와 업체 페인포인트 언급 포함)"
}`;

      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json" }
        })
      });

      if (res.ok) {
        const data = await res.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        const parsed = JSON.parse(text);
        renderStrategyResult(parsed, "Gemini 실시간 AI 분석");
        btn.disabled = false;
        btn.textContent = "✨ 전략 재분석 생성";
        return;
      }
    } catch (e) {
      console.warn("Gemini API fallback triggered:", e);
    }
  }

  // Smart Rule-Based Local Engine (Works Offline & Without API Key)
  const pain1 = biz.sentiment.painpoints[0] || "광고 소재 피로도 누적";
  const pain2 = biz.sentiment.painpoints[1] || "단골 리타겟팅 미활용";
  const q1 = biz.sentiment.questions[0] || "가격 및 이용 조건 문의";

  const fallbackStrategy = {
    hooks: [
      `[데이터 기반 진단] 현재 '${biz.adStatus}'으로 월 ${biz.estimatedBudget} 수준을 집행 중이나, '${pain1}' 문제로 실제 문의 전환율을 30% 이상 손실하고 있습니다.`,
      `[댓글 전환 병목 해소] 고객들이 광고 댓글에서 반복적으로 묻는 '${q1}' 정보를 비즈프로필 소식 및 첫 번째 카드 이미지에 배치하면 채팅 이탈률을 즉시 줄일 수 있습니다.`,
      `[단골 자산 수익화] 확보된 단골 ${biz.regulars}명에게 '${pain2}' 이슈를 보완한 전용 시크릿 쿠폰을 발송해 광고비 추가 지출 없이 재방문 매출을 창출하는 [${goal}] 모델을 제안합니다.`
    ],
    improvements: [
      `소재 A/B 테스트: 기존 텍스트 중심 소재 대신 '${biz.sentiment.positive[0] || "실제 고객 후기"}'를 전면 배치한 비포/애프터형 카드뉴스로 교체하여 클릭률(CTR) 개선`,
      `타겟 반경 정밀화: 전환 단가가 높은 핵심 생활권(반경 1.5~2km)으로 예산을 집중하고, 유휴 시간대(평일 오후) 한정 당근 쿠폰 연동`
    ],
    chatScript: `안녕하세요, ${biz.name} 원장님(대표님)! ${biz.region} 지역 로컬 마케팅 파트너입니다.

당근에서 집행 중이신 '${biz.adHistory[0]?.title || "지역 광고"}'와 고객 후기 ${biz.reviewCount}개를 면밀히 살펴보았습니다. '${biz.sentiment.positive[0] || "서비스 만족도"}'에 대한 동네 주민분들의 평가는 매우 훌륭한 반면, 광고 댓글에서 '${q1}' 관련 문의가 반복되고 '${pain1}' 부분 때문에 아쉽게 이탈하는 잠재 고객이 보이고 있습니다.

현재 집행 중이신 광고 예산(${biz.estimatedBudget})은 그대로 유지하면서, [${goal}] 세팅과 고전환 소재 2종 리뉴얼만으로 실제 예약 문의를 1.5배 높이는 무료 진단 리포트를 정리해 두었습니다. 이번 주 중 10분 정도 통화나 방문 미팅 가능하실까요?`
  };

  renderStrategyResult(fallbackStrategy, apiKey ? "로컬 스마트 분석(폴백)" : "스마트 규칙 엔진 (오프라인 지원)");
  btn.disabled = false;
  btn.textContent = "✨ 전략 재분석 생성";
}

function renderStrategyResult(strategy, badgeText) {
  const outputDiv = document.getElementById('strategy-output');
  outputDiv.innerHTML = `
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <h4 class="text-sm font-extrabold text-slate-900">1. 핵심 영업 공략 포인트 (Sales Hooks)</h4>
        <span class="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600">${badgeText}</span>
      </div>
      <div class="space-y-2">
        ${strategy.hooks.map(h => `
          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 leading-relaxed font-medium">
            💡 ${h}
          </div>
        `).join('')}
      </div>

      <h4 class="text-sm font-extrabold text-slate-900 pt-2">2. 광고 소재 및 타겟팅 개선 제안</h4>
      <ul class="space-y-2">
        ${strategy.improvements.map(imp => `
          <li class="p-3 rounded-xl bg-orange-50/50 border border-orange-200/70 text-xs text-slate-800 flex items-start gap-2">
            <span class="text-orange-600 font-bold">✔</span>
            <span>${imp}</span>
          </li>
        `).join('')}
      </ul>

      <div class="pt-2">
        <div class="flex items-center justify-between mb-2">
          <h4 class="text-sm font-extrabold text-slate-900">3. 당근채팅 / 콜드콜 실전 영업 스크립트</h4>
          <button onclick="copyScriptText()" class="px-3 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition">
            📋 스크립트 복사
          </button>
        </div>
        <textarea id="sales-script-box" rows="7" class="w-full p-4 rounded-xl border border-slate-300 bg-slate-50 text-xs text-slate-800 leading-relaxed font-medium focus:outline-none">${strategy.chatScript}</textarea>
      </div>
    </div>
  `;
}

function copyScriptText() {
  const box = document.getElementById('sales-script-box');
  box.select();
  navigator.clipboard.writeText(box.value);
  alert("영업 제안 스크립트가 클립보드에 복사되었습니다!");
}

// Export Markdown Proposal Report
function exportReportMarkdown() {
  const biz = advertisers.find(b => b.id === selectedBizId);
  if (!biz) return;
  const scriptText = document.getElementById('sales-script-box')?.value || "";

  const md = `# [당근 Biz Sales Intel] ${biz.name} 광고 유치 제안 리포트

- **지역**: ${biz.region}
- **업종**: ${biz.category}
- **현재 광고 상태**: ${biz.adStatus} (추정 예산: ${biz.estimatedBudget})
- **비즈프로필 지표**: 단골 ${biz.regulars}명 / 후기 ${biz.reviewCount}개 (★${biz.rating}) / 응답률 ${biz.responseRate}

## 1. 광고 노출 지면 및 이력 요약
${biz.placements.map(p => `- ${p.channel} (${p.radius}) - 상태: ${p.status}, CTR: ${p.ctr}`).join('\n')}

### 최근 집행 히스토리
${biz.adHistory.map(h => `- **[${h.date}] ${h.title}**: ${h.note}`).join('\n')}

## 2. 리뷰 및 댓글 감성 분석
- **강점(긍정 키워드)**: ${biz.sentiment.positive.join(', ')}
- **전환 병목(반복 문의)**: ${biz.sentiment.questions.join(', ')}
- **영업 공략점(페인포인트)**: ${biz.sentiment.painpoints.join(', ')}

## 3. B2B 광고 유치 실전 스크립트
\`\`\`text
${scriptText}
\`\`\`
`;

  const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${biz.name}_당근광고_영업제안서.md`;
  a.click();
  URL.revokeObjectURL(url);
}

// Modals Logic
function openCustomInputModal() {
  document.getElementById('custom-input-modal').classList.remove('hidden');
}
function closeCustomInputModal() {
  document.getElementById('custom-input-modal').classList.add('hidden');
}

function submitCustomBusiness() {
  const name = document.getElementById('inp-name').value.trim();
  const region = document.getElementById('inp-region').value.trim();
  const category = document.getElementById('inp-category').value.trim() || "로컬 서비스";
  const metricsStr = document.getElementById('inp-metrics').value.trim();
  const adCopy = document.getElementById('inp-ad-copy').value.trim() || "피드 광고 및 비즈프로필 소식 집행중";
  const reviewsRaw = document.getElementById('inp-reviews').value.trim();

  if (!name || !region) {
    alert("업체명과 지역(동네)을 입력해주세요.");
    return;
  }

  const regularsMatch = metricsStr.match(/단골\s*(\d+)/);
  const reviewsMatch = metricsStr.match(/후기\s*(\d+)/);
  const regulars = regularsMatch ? parseInt(regularsMatch[1], 10) : 120;
  const reviewCount = reviewsMatch ? parseInt(reviewsMatch[1], 10) : 25;

  const reviewLines = reviewsRaw ? reviewsRaw.split('\n').filter(l => l.trim()) : ["친절하고 서비스가 만족스럽습니다.", "가격이나 예약 조건이 본문에 더 자세히 나오면 좋겠어요."];
  const parsedReviews = reviewLines.map((line, i) => {
    const isNeg = /아쉽|불편|협소|늦|비싸|안 나와|불만/.test(line);
    const isQ = /\?|문의|얼마|가격|가능|주차/.test(line);
    return {
      author: `당근이웃_${i + 1}`,
      type: isNeg ? "개선요청" : isQ ? "광고댓글" : "단골후기",
      sentiment: isNeg ? "negative" : isQ ? "question" : "positive",
      text: line.trim()
    };
  });

  const newBiz = {
    id: `biz-custom-${Date.now()}`,
    name,
    region,
    district: region.split(' ')[1] || region,
    category,
    tagline: adCopy.slice(0, 70),
    adStatus: "직접 입력 분석 업체",
    regulars,
    reviewCount,
    rating: 4.8,
    responseRate: "93% (평균 12분 이내)",
    estimatedBudget: "월 40~70만원 (추정)",
    searchKeywordUrl: `https://www.daangn.com/kr/search/${encodeURIComponent(region + ' ' + name)}/`,
    placements: [
      { channel: "홈 피드 지역광고 (입력 데이터 기반)", radius: `${region} 반경 2km`, status: "활성", ctr: "2.1%" }
    ],
    monthlyMetrics: {
      labels: ["8월", "9월", "10월", "11월", "12월"],
      impressions: [8000, 9500, 11000, 12500, 14000],
      ctr: [2.2, 2.1, 2.0, 2.1, 2.1]
    },
    adHistory: [
      { date: new Date().toISOString().slice(0, 10), title: adCopy, note: "사용자 직접 입력 데이터 기반 분석 등록" }
    ],
    sentiment: {
      positive: ["지역 주민 인지도", "친절한 응대"],
      questions: parsedReviews.filter(r => r.sentiment === 'question').map(r => r.text.slice(0, 22) + "...").concat(["상세 가격 및 예약 조건"]).slice(0, 3),
      painpoints: parsedReviews.filter(r => r.sentiment === 'negative').map(r => r.text.slice(0, 24) + "...").concat(["신규 유입 대비 단골 리타겟팅 부족"]).slice(0, 3)
    },
    reviews: parsedReviews
  };

  advertisers.unshift(newBiz);
  localStorage.setItem('daangn_advertisers_db', JSON.stringify(advertisers));
  closeCustomInputModal();
  document.getElementById('search-input').value = "";
  document.getElementById('region-filter').value = "ALL";
  renderAdvertiserList(advertisers);
  selectAdvertiser(newBiz.id);
}

function openApiKeyModal() {
  document.getElementById('gemini-api-key-input').value = localStorage.getItem('gemini_api_key') || "";
  document.getElementById('apikey-modal').classList.remove('hidden');
}
function closeApiKeyModal() {
  document.getElementById('apikey-modal').classList.add('hidden');
}
function saveApiKey() {
  const key = document.getElementById('gemini-api-key-input').value.trim();
  if (key) {
    localStorage.setItem('gemini_api_key', key);
    alert("Gemini API 키가 저장되었습니다.");
  }
  closeApiKeyModal();
  generateAIStrategy();
}
function clearApiKey() {
  localStorage.removeItem('gemini_api_key');
  document.getElementById('gemini-api-key-input').value = "";
  alert("저장된 API 키가 삭제되었습니다.");
  closeApiKeyModal();
}
