// 프로젝트 데이터 (번역 대상 필드는 { ko, en })
// 내용은 각 프로젝트의 공개 소개 페이지(fsclass-n.github.io/*)와 서비스 화면을 확인하여 작성했습니다.
// 확인되지 않은 항목은 임의로 채우지 않고 null 또는 TODO 주석으로 남겨 두었습니다.
//
// 필드 설명
// - services : 실제 서비스 바로가기(여러 개 가능, 첫 번째가 대표 링크)
// - github   : GitHub 프로젝트 소개 페이지(서비스와 구분되어 표시)
// - repo     : 소스코드 저장소(선택)
// - role     : 본인 담당 역할 (확인 전이면 null → 화면에서 자동으로 숨김)
// - metrics  : 소개 페이지에 공개된 정량 지표(선택)

const githubPages = { ko: '프로젝트 소개 (GitHub Pages)', en: 'Project page (GitHub Pages)' }

export const projects = [
  {
    id: 'parkpick',
    name: { ko: '파크픽 (Parkpick)', en: 'Parkpick' },
    kind: { ko: 'Team Project · 3조', en: 'Team Project · Team 3' },
    meta: { ko: 'CCTV 영상 AI · 주차관제', en: 'CCTV AI · parking control' },
    image: '/images/parkpick.webp',
    imageAlt: { ko: '파크픽 주차관제 플랫폼 화면', en: 'Parkpick service main screen' },
    overview: {
      ko: 'CCTV 영상 AI로 주차면 점유를 실시간 판별하고 빈 자리 유도·내 차 찾기·AI 운영 리포트를 제공하는 주차관제 플랫폼입니다.',
      en: 'A parking-control platform that detects slot occupancy in real time from CCTV video AI and provides empty-slot guidance, car finder and AI operation reports.',
    },
    features: {
      ko: [
        '6종 주차면 상태를 색상으로 보여 주는 실시간 관제 맵(WebSocket)',
        '입구 기준 가까운 빈자리 추천과 내 차 찾기',
        '점유율·회전율·혼잡도 통계와 Gemini AI 운영 리포트',
      ],
      en: [
        'Real-time control map showing six slot states by color over WebSocket',
        'Nearest empty-slot recommendation from the entrance and a car finder',
        'Occupancy, turnover and congestion stats with Gemini-written operation reports',
      ],
    },
    coreTech: {
      ko: [
        '프레임 디바운싱을 둔 ROI 점유 판별, REST와 WebSocket을 함께 제공하는 비동기 백엔드, 쓰기 403 차단 미들웨어.',
      ],
      en: [
        'ROI occupancy detection with frame debouncing',
        'Async backend serving REST and WebSocket, with middleware that blocks writes (403) for the read-only admin',
      ],
    },
    stack: ['React', 'FastAPI', 'YOLO', 'OpenCV', 'WebSocket', 'Gemini', 'TiDB', 'Docker'],
    services: [{ label: 'Render', url: 'https://parkpick.onrender.com/' }],
    github: { label: githubPages, url: 'https://fsclass-n.github.io/parkpick/' },
    repo: 'https://github.com/fsclass-n/parkpick',
    role: null,
    metrics: null,
  },
  {
    id: 'movpick',
    name: { ko: '무브픽 (Movpick)', en: 'Movpick' },
    kind: { ko: 'Team Project · 3조', en: 'Team Project · Team 3' },
    meta: { ko: '상영시간표 · 명당 좌석 알림', en: 'Showtimes · prime-seat alerts' },
    image: '/images/movpick.webp',
    imageAlt: { ko: '무브픽 영화 상영시간표와 명당 좌석 추천 화면', en: 'Movpick service main screen' },
    overview: {
      ko: '멀티플렉스 3사의 상영시간표를 RPA로 수집하고, 명당 좌석을 추천해 취소표를 실시간으로 알려 주는 서비스입니다.',
      en: 'A service that collects showtimes from three multiplex chains with RPA, recommends prime seats and alerts you in real time when seats open up.',
    },
    features: {
      ko: [
        '3사 RPA 어댑터로 30분마다 수집하고 재실행에 안전한 upsert',
        '좌석 위치 점수화로 비어 있는 명당 최대 4석 추천',
        'WebSocket 실시간 취소표 알림과 사용자별 중복 알림 방지',
      ],
      en: [
        'Three-chain RPA adapters every 30 minutes with re-run-safe upsert',
        'Seat-position scoring that recommends up to four empty prime seats',
        'Real-time WebSocket cancellation alerts without duplicate notifications per user',
      ],
    },
    coreTech: {
      ko: [
        '차단되는 사이트는 HTTP 우선·실패 시에만 Playwright, (chain, external_id) 유일 제약으로 같은 데이터를 다시 받아도 안전.',
      ],
      en: [
        'HTTP first and Playwright only on failure for blocked sites',
        'A (chain, external_id) unique constraint keeps re-collected data safe',
      ],
    },
    stack: ['React', 'FastAPI', 'Playwright', 'NumPy · pandas', 'WebSocket', 'TiDB', 'Docker'],
    services: [{ label: 'Render', url: 'https://movpick.onrender.com/' }],
    github: { label: githubPages, url: 'https://fsclass-n.github.io/movpick/' },
    repo: 'https://github.com/fsclass-n/movpick',
    role: null,
    metrics: null,
  },
  {
    id: 'recipepick',
    name: { ko: '레시피픽 (Recipepick)', en: 'Recipepick' },
    kind: { ko: 'Team Project · 3조', en: 'Team Project · Team 3' },
    meta: { ko: '할인 식재료 · 건강 맞춤 레시피', en: 'Discount data · health-aware recipes' },
    image: '/images/recipepick.webp',
    imageAlt: { ko: '레시피픽 할인 식재료 맞춤 레시피 화면', en: 'Recipepick service main screen' },
    overview: {
      ko: '대형마트 할인 식재료를 RPA로 수집하고, 냉장고 재고와 건강 상태에 맞춰 Gemini가 레시피를 만들어 주는 플랫폼입니다.',
      en: 'A platform that collects supermarket discounts with RPA and has Gemini create recipes that fit your fridge stock and health condition.',
    },
    features: {
      ko: [
        'Playwright 헤드리스 수집(기본 60분 주기, robots.txt 준수)과 정제',
        '냉장고 재고와 할인 상품 매칭',
        '건강 상태를 반영한 Gemini 맞춤 레시피와 추천 근거',
      ],
      en: [
        'Headless Playwright collection (default every 60 minutes, robots.txt respected) and cleaning',
        'Matching fridge stock with discounted products',
        'Gemini recipes tailored to health conditions with the reasons shown',
      ],
    },
    coreTech: {
      ko: [
        '크롤링은 asyncio.to_thread 워커 스레드와 락으로 분리, response_schema 구조화 출력과 모델 체인 fallback.',
      ],
      en: [
        'Crawling isolated in an asyncio.to_thread worker with a lock',
        'Structured output via response_schema with a model-chain fallback',
      ],
    },
    stack: ['React', 'FastAPI', 'Playwright', 'Gemini', 'WebSocket', 'TiDB', 'Docker', 'Render'],
    services: [{ label: 'Render', url: 'https://recipepick.onrender.com/' }],
    github: { label: githubPages, url: 'https://fsclass-n.github.io/recipepick/' },
    repo: 'https://github.com/fsclass-n/recipepick',
    role: null,
    metrics: null,
  },
]
