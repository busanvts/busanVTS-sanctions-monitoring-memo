// 부산항 VTS 제재선박 프로토타입 — 시연용 데이터
// · 제재체계 집계: 2026.12 공개 집계 기준 (보고서 v6 표 2와 동일 수치)
// · 지도 위 선박 9척(제재 7 + 정상 2): 시연용 가상 선박 · 시연용 가상 위치 (실제 AIS 아님)
// · 관제구역 경계: sectors-data.js (법제처 「선박교통관제에 관한 규정」 [별표 1] 실제 좌표)
window.VTS_DEMO = (function () {
  'use strict';

  var ORG_LINKS = {
    UN: { label: 'UN 안보리 1718 목록', url: 'https://main.un.org/securitycouncil/en/sanctions/1718/materials' },
    KR: { label: '외교부', url: 'https://www.mofa.go.kr/' },
    US: { label: '美 OFAC Sanctions List Search', url: 'https://sanctionssearch.ofac.treas.gov/' },
    EU: { label: 'EU Sanctions Map', url: 'https://www.sanctionsmap.eu/' },
    UK: { label: 'UK Sanctions List', url: 'https://www.gov.uk/government/publications/the-uk-sanctions-list' },
    CA: { label: '캐나다 통합제재 목록', url: 'https://www.international.gc.ca/world-monde/international_relations-relations_internationales/sanctions/consolidated-consolide.aspx' },
    AU: { label: '호주 DFAT 통합제재 목록', url: 'https://www.dfat.gov.au/international-relations/security/sanctions/consolidated-list' }
  };

  var REGIMES = [
    { id: 'un', tier: 1, name: 'UN 안보리', short: 'UN', count: 61,
      basis: '안보리 결의 2270·2397호 기반 — 대북 제재',
      target: '북한 불법 해상활동·대량살상무기·금수품 운송 차단',
      effect: '원칙적 입항 금지 — 즉시 통보·입항 불허', color: '#f87171' },
    { id: 'kr', tier: 1, name: '대한민국 독자제재', short: '韓', count: 37,
      basis: '외교부 지정 고시 / 「선박입출항법」 제4조·시행령 제3조',
      target: '국가안전보장 특별관리 대상 선박',
      effect: '관리청 사전허가 필수 — 승인 여부 확인', color: '#fb7185' },
    { id: 'us', tier: 2, name: '미국 OFAC SDN', short: '美', count: 1553,
      basis: '미 재무부 해외자산통제국 특별지정제재목록(SDN)',
      target: '대러·대북·대이란·국제범죄·불법 환적 연계',
      effect: '국내법 금지 없음 — 선제 공유(세컨더리 제재)', color: '#fbbf24' },
    { id: 'eu', tier: 2, name: 'EU FSF', short: 'EU', count: 798,
      basis: 'EU 대러·대북 등 독자제재 금융·해상 목록',
      target: '러시아 그림자 선단(Shadow Fleet) 에너지·유조선 집중 지정',
      effect: '국내법 금지 없음 — 선제 공유', color: '#fbbf24' },
    { id: 'uk', tier: 2, name: '영국 UK Sanctions List', short: '英', count: 694,
      basis: '외무부·OFSI 통합 독자제재 목록 — 2026. 1. 28. 단일화',
      target: '대러 원유·유조선·보험 회피 선박 집중',
      effect: '국내법 금지 없음 — 선제 공유', color: '#fbbf24' },
    { id: 'ca', tier: 3, name: '캐나다 SEMA', short: '加', count: 731,
      basis: '특별경제조치법(SEMA) 기반 독자제재 목록',
      target: 'G7 공조 차원 대러·대북 등',
      effect: '국내법 금지 없음 — 모니터링·동향 참고', color: '#f59e0b' },
    { id: 'au', tier: 3, name: '호주 DFAT', short: '豪', count: 360,
      basis: '외교통상부 통합제재 목록',
      target: '인도-태평양 파트너 공조 차원',
      effect: '국내법 금지 없음 — 모니터링·동향 참고', color: '#f59e0b' }
  ];

  var TIER_INFO = {
    1: { label: '1군', title: '1군 (직접 통제)', desc: 'UN 안보리·대한민국 독자제재 — 입항금지·사전허가 등 국내법적 효력 보유' },
    2: { label: '2군', title: '2군 (핵심 참고)', desc: '미국 OFAC SDN·EU FSF·영국 UK — 국내법상 입항금지 효력은 없으나 세컨더리 제재 핵심 목록' },
    3: { label: '3군', title: '3군 (확장 참고)', desc: '캐나다 SEMA·호주 DFAT — 동맹국 독자제재, 국제 공조·선사 리스크 관리 참고 목록' }
  };

  // 국내 법적 근거 · 대응 원칙 (보고서 v6 Ⅱ장 기준)
  var LEGAL = [
    { key: 'un', tag: '1군 · 즉시 조치', title: 'UN 입항금지', body: 'UN 안보리 결의 2270호·2397호 — 대북 제재선박의 회원국 입항금지 의무. 원칙적 입항 금지(긴급·출항지 복귀 등 예외 제외) — 즉시 관계기관 통보·입항 불허.', src: 'UN 안보리 결의 2270·2397호' },
    { key: 'kr', tag: '1군 · 즉시 조치', title: '대한민국 사전허가', body: '외교부 지정 고시 / 「선박입출항법」 제4조·시행령 제3조 — 국가안전보장 특별관리 대상 선박은 입항 전 관리청 사전허가 필수. 승인 여부 확인 후 입항 허용.', src: '외교부 지정 고시 · 「선박입출항법」' },
    { key: 'sec', tag: '2군 · 선제 공유', title: '세컨더리 제재 대응', body: '美 OFAC SDN·EU FSF·영국 UK — 국내법상 입항을 금지할 수 없으나 달러 결제망·국제 해상보험·선급과 직결. 입항 전 사실관계를 확인해 관계기관(외교부·관세청·해수부·국정원)에 선제 공유 — 과잉 대응 지양.', src: '미 재무부·EU·영국 독자제재 목록' },
    { key: 'icpo', tag: '참고', title: '인터폴 Purple Notice 참고', body: '국제 형사경찰기구(INTERPOL)의 수법 정보 통보(Purple Notice)와 INTERPOL-UN Special Notice는 제재 회피 수법(선명·IMO 변경, 위장 환적 등)을 공유하는 참고 채널. 법적 구속력·입항금지 효력은 없음.', src: 'INTERPOL Purple Notice · UN Special Notice' }
  ];

  var PRINCIPLES = [
    { tag: '즉시 조치', target: 'UN 안보리 · 대한민국 독자제재', action: '관계기관 즉시 통보 · 입항 불허 / 사전허가 승인 여부 확인', basis: '입항금지·사전허가 의무 이행' },
    { tag: '선제 공유', target: '美 OFAC SDN · EU FSF · 영국 UK', action: '입항 전 사실관계 확인 → 관계기관(외교부·관세청·해수부·국정원) 선제 공유', basis: '국내법 강제 없음 — 과잉 대응 지양' },
    { tag: '참고 모니터링', target: '캐나다 SEMA · 호주 DFAT', action: '동향 추적 · 선사 리스크 관리 정보 제공', basis: '국제 공조 참고' }
  ];

  // ---------- 시연용 가상 선박 9척 (위치·제원·IMO 모두 가상) ----------
  var VESSELS = [
    { id: 'E', name: '예시 벌크선 E', nameEn: 'EXAMPLE BULKER E', kind: 'priority', tier: 1, accent: 'red',
      orgs: ['UN'], orgLabel: 'UN 안보리', badge: 'UN · 입항금지', action: '입항금지', actionText: '즉시 관계기관 통보 · 입항 불허',
      lat: 34.931542, lng: 129.130554, sectorId: 'sector3', sectorLabel: '관제3섹터 외측 해역',
      labelDir: 'left', gap: 22, top: -16, z: 560,
      imo: '9XXXXXX', gt: '21,800 GT', type: '벌크선 (Bulk Carrier)', dim: '152m × 23m', flag: '예시 국적',
      heading: 20, speed: '11.8 kn', dest: '부산항', track: '북북서향 — 부산항 접근',
      basisTitle: 'UN 안보리 결의 2270·2397호', basisText: '회원국 입항금지 의무 — 원칙적 입항 금지(긴급·출항지 복귀 등 예외 제외). 입항 전 즉시 관계기관 통보·입항 불허.',
      ai: 'UN 1718 지정선박 유형. 부산항 외측 접근 항적 — 즉시 확인 후 관계기관 통보가 필요한 최우선 대상.' },
    { id: 'D', name: '예시 컨테이너선 D', nameEn: 'EXAMPLE CONTAINER D', kind: 'priority', tier: 1, accent: 'crimson',
      orgs: ['KR'], orgLabel: '대한민국 독자제재', badge: '대한민국 · 사전허가', action: '사전허가', actionText: '관리청 사전허가 승인 여부 확인',
      lat: 34.966999, lng: 129.041290, sectorId: 'sector2', sectorLabel: '관제2섹터 남측 경계 밖 해역',
      labelDir: 'right', gap: 24, top: -16, z: 550,
      imo: '9XXXXXX', gt: '34,200 GT', type: '컨테이너선 (Container Ship)', dim: '186m × 32m', flag: '예시 국적',
      heading: 90, speed: '13.2 kn', dest: '부산항', track: '동향 — 부산항 접근',
      basisTitle: '외교부 지정 고시 / 「선박입출항법」 제4조·시행령 제3조', basisText: '국가안전보장 특별관리 대상 선박 — 관리청 사전허가 필수. 승인 여부를 입항 전 반드시 확인.',
      ai: '대한민국 독자제재 유형 — 사전허가 승인 여부 미확인 상태. 입항 전 관리청 확인 필요.' },
    { id: 'A', name: '예시 유조선 A', nameEn: 'EXAMPLE TANKER A', kind: 'alert', tier: 2, accent: 'red',
      orgs: ['US', 'EU', 'UK'], orgLabel: '美 OFAC · EU · UK', badge: '美 OFAC · EU · UK', action: '선제 공유', actionText: '입항 전 사실관계 확인 → 관계기관 선제 공유',
      lat: 34.974876, lng: 129.240417, sectorId: 'sector3', sectorLabel: '관제3섹터 외측 해역',
      labelDir: 'right', gap: 33, top: -17, z: 620, thumb: 'tanker-thumb.png',
      imo: '9XXXXXX', gt: '28,450 GT', type: '유조선 (Tanker)', dim: '145m × 24m', flag: '예시 국적',
      heading: 45, speed: '12.4 kn', dest: '일본', track: '북동향 — 신고 목적지와 불일치',
      basisTitle: '美 OFAC SDN · EU FSF · 英 UK Sanctions List', basisText: '국내법상 입항금지 효력은 없으나 세컨더리 제재 핵심 목록. 입항 전 사실관계 확인 후 관계기관에 선제 공유 — 과잉 대응 지양.',
      ai: '신고 목적지(일본)와 항적(북동향) 불일치 — 목적지 허위신고 정황. 3중 해외 제재 목록 등재 유형으로 부산항 접근 시 선제 확인 필요.' },
    { id: 'F', name: '예시 유조선 F', nameEn: 'EXAMPLE TANKER F', sub: '美 OFAC', kind: 'caution', tier: 2, accent: 'orange',
      orgs: ['US'], orgLabel: '美 OFAC SDN', badge: '美 OFAC', action: '선제 공유', actionText: '입항 전 사실관계 확인 → 관계기관 선제 공유',
      lat: 35.098563, lng: 129.076996, sectorId: 'sector1', sectorLabel: '관제1섹터 북항 해상',
      labelDir: 'left', gap: 15, top: -8, z: 470, thumb: 'tanker-thumb.png',
      imo: '9XXXXXX', gt: '19,600 GT', type: '유조선 (Tanker)', dim: '128m × 21m', flag: '예시 국적',
      heading: 300, speed: '9.8 kn', dest: '부산항', track: '남동향',
      basisTitle: '美 OFAC SDN', basisText: '국내법상 입항금지 효력은 없으나 세컨더리 제재 핵심 목록. 입항 전 사실관계 확인 후 관계기관 선제 공유.',
      ai: '美 OFAC SDN 등재 유형 — 국내법 효력 없음. 세컨더리 제재 대응 차원의 선제 공유 대상.' },
    { id: 'B', name: '예시 화물선 B', nameEn: 'EXAMPLE CARGO B', sub: '캐나다(SEMA)', kind: 'caution', tier: 3, accent: 'orange',
      orgs: ['CA'], orgLabel: '캐나다 SEMA', badge: '캐나다 SEMA', action: '모니터링', actionText: '동향 추적 · 참고 모니터링',
      lat: 35.072155, lng: 129.115448, sectorId: 'sector1', sectorLabel: '관제1섹터 북항 해상',
      labelDir: 'right', gap: 15, top: -8, z: 470,
      imo: '9XXXXXX', gt: '15,300 GT', type: '일반화물선 (General Cargo)', dim: '142m × 20m', flag: '예시 국적',
      heading: 210, speed: '10.5 kn', dest: '부산항', track: '남서향',
      basisTitle: '캐나다 SEMA', basisText: '국내법상 금지 없음 — 동맹국 독자제재. 동향 추적·선사 리스크 관리 정보 제공(참고 모니터링).',
      ai: '캐나다 SEMA 독자제재 — G7 공조 참고 목록. 모니터링 지속.' },
    { id: 'C', name: '예시 유조선 C', nameEn: 'EXAMPLE TANKER C', sub: 'EU', kind: 'caution', tier: 2, accent: 'orange',
      orgs: ['EU'], orgLabel: 'EU FSF', badge: 'EU FSF', action: '선제 공유', actionText: '입항 전 사실관계 확인 → 관계기관 선제 공유',
      lat: 34.994566, lng: 129.027557, sectorId: 'sector2', sectorLabel: '관제2섹터 남외항 해상',
      labelDir: 'left', gap: 15, top: -8, z: 470, thumb: 'tanker-thumb.png',
      imo: '9XXXXXX', gt: '22,400 GT', type: '유조선 (Tanker)', dim: '138m × 22m', flag: '예시 국적',
      heading: 270, speed: '8.6 kn', dest: '부산항', track: '서향',
      basisTitle: 'EU FSF', basisText: '국내법상 입항금지 효력은 없으나 세컨더리 제재 핵심 목록. 입항 전 사실관계 확인 후 관계기관 선제 공유.',
      ai: 'EU FSF 등재 유형(그림자 선단 연계) — 국내법 효력 없음. 선제 공유·주의 관찰 대상.' },
    { id: 'G', name: '예시 벌크선 G', nameEn: 'EXAMPLE BULKER G', sub: '호주(DFAT)', kind: 'caution', tier: 3, accent: 'orange',
      orgs: ['AU'], orgLabel: '호주 DFAT', badge: '호주 DFAT', action: '모니터링', actionText: '동향 추적 · 참고 모니터링',
      lat: 35.044052, lng: 129.013824, sectorId: 'sector2', sectorLabel: '관제2섹터 감천·남외항 해상',
      labelDir: 'right', gap: 15, top: -8, z: 470,
      imo: '9XXXXXX', gt: '24,100 GT', type: '벌크선 (Bulk Carrier)', dim: '160m × 24m', flag: '예시 국적',
      heading: 180, speed: '9.2 kn', dest: '부산항', track: '남향',
      basisTitle: '호주 DFAT', basisText: '국내법상 금지 없음 — 동맹국 독자제재. 동향 추적·선사 리스크 관리 정보 제공(참고 모니터링).',
      ai: '호주 DFAT 통합제재 목록 — 인도-태평양 공조 참고. 모니터링 지속.' },
    { id: 'N1', name: 'KOREA EXPRESS (예시)', nameEn: 'KOREA EXPRESS (DEMO)', kind: 'normal', tier: 0, accent: 'green',
      orgs: [], orgLabel: '정상', badge: '정상', action: '정상', actionText: '조치 없음',
      lat: 35.117100, lng: 129.209518, sectorId: 'sector1', sectorLabel: '관제1섹터 북항 해상',
      heading: 32, speed: '12.0 kn', imo: '9XXXXXX', gt: '18,300 GT', type: '컨테이너선 (Container Ship)', dim: '172m × 28m', flag: '예시 국적',
      dest: '부산항', track: '북동향',
      basisTitle: '7대 제재목록 대조', basisText: '7대 제재목록 대조 결과 일치 없음 — 정상 운항(시연).',
      ai: '7대 제재목록 대조 결과 일치 없음 — 정상 운항 선박.' },
    { id: 'N2', name: 'BUSAN PIONEER (예시)', nameEn: 'BUSAN PIONEER (DEMO)', kind: 'normal', tier: 0, accent: 'green',
      orgs: [], orgLabel: '정상', badge: '정상', action: '정상', actionText: '조치 없음',
      lat: 35.038430, lng: 129.178619, sectorId: 'sector1', sectorLabel: '관제1섹터 남측 해상',
      heading: 118, speed: '10.2 kn', imo: '9XXXXXX', gt: '12,700 GT', type: '일반화물선 (General Cargo)', dim: '132m × 19m', flag: '예시 국적',
      dest: '부산항', track: '남동향',
      basisTitle: '7대 제재목록 대조', basisText: '7대 제재목록 대조 결과 일치 없음 — 정상 운항(시연).',
      ai: '7대 제재목록 대조 결과 일치 없음 — 정상 운항 선박.' }
  ];

  // 예시 유조선 A 항적 (가상)
  var TRACK_A = [
    [34.932667, 129.185486],
    [34.946739, 129.202652],
    [34.960809, 129.221191],
    [34.974876, 129.240417]
  ];

  // 지도 라벨 (v3와 동일한 실제 위치)
  var SECTOR_LABELS = [
    { id: 'sector1', lat: 35.02311, lng: 129.13714, name: '관제1섹터', sub: '북항 · CH.12' },
    { id: 'sector2', lat: 35.02143, lng: 129.03071, name: '관제2섹터', sub: '감천·남외항 · CH.09' },
    { id: 'sector3', lat: 34.89771, lng: 129.08908, name: '관제3섹터', sub: '부산항 외측 · CH.09/12' }
  ];
  var PLACE_LABELS = [
    { name: '영도', lat: 35.07541, lng: 129.06779, cls: 'land' },
    { name: '북항', lat: 35.1114, lng: 129.06024, cls: 'sea' },
    { name: '감천항', lat: 35.06979, lng: 128.99981, cls: 'sea' },
    { name: '오륙도', lat: 35.09172, lng: 129.12684, cls: 'sea' }
  ];

  // AI 아침 브리핑 예시 (시연용 가상 선박 기준)
  var BRIEFING = {
    when: '2026-12-29(화) 08:30 발송',
    subject: '[부산항 VTS] 국제 제재선박 일일 브리핑 — 2026-12-29(화)',
    from: 'AI 조기인지 모니터링 (외부망 자체 웹페이지)',
    to: '관제사 공직메일 (korea.kr)',
    bullets: [
      { tone: 'red', html: '<b>최우선 2척</b> — UN 입항금지 1 · 한국 사전허가 1 <b>(즉시 확인)</b>' },
      { tone: 'amber', html: '<b>해외 제재 5척</b> — 美·EU·英 목적지 불일치 1, 美·EU·加·豪 주의 4' },
      { tone: 'blue', html: '<b>7대 제재체계 자동 대조 완료</b> — korea.kr 첨부 엑셀 연계' }
    ],
    rows: [
      { grade: '최우선', cls: 'g1', name: '예시 벌크선 E', org: 'UN 안보리', sector: '관제3섹터', action: '입항금지 · 즉시 통보' },
      { grade: '최우선', cls: 'g1', name: '예시 컨테이너선 D', org: '대한민국 독자제재', sector: '관제2섹터', action: '사전허가 승인 확인' },
      { grade: '경보', cls: 'g2', name: '예시 유조선 A', org: '美 OFAC·EU·UK', sector: '관제3섹터', action: '선제 공유 · 목적지 불일치' },
      { grade: '주의', cls: 'g3', name: '예시 유조선 F', org: '美 OFAC', sector: '관제1섹터', action: '선제 공유' },
      { grade: '주의', cls: 'g3', name: '예시 유조선 C', org: 'EU FSF', sector: '관제2섹터', action: '선제 공유' },
      { grade: '주의', cls: 'g3', name: '예시 화물선 B', org: '캐나다 SEMA', sector: '관제1섹터', action: '참고 모니터링' },
      { grade: '주의', cls: 'g3', name: '예시 벌크선 G', org: '호주 DFAT', sector: '관제2섹터', action: '참고 모니터링' }
    ],
    attachment: '부산항VTS_7대제재체계_일일모니터링_예시_v3.xlsx (가상 예시)'
  };

  var OPS = [
    { title: '24시간 상시 확인', body: '교대근무 중 언제라도 외부망 웹·QR로 즉시 확인 — 야간·휴일 예외 없음. 조회 시점의 최신 7대 목록을 자동 반영.' },
    { title: '공개·오픈소스 자료만 활용', body: '해수부 공공빅데이터(선박운항정보 020)·공식 공개 제재목록·오픈소스 지도/라이브러리만 사용 — 비공개 자료 0건, 내부 관제망·개인정보 미연계.' },
    { title: 'korea.kr 단순 수신', body: '공직메일(korea.kr)은 외부에서 발송한 브리핑을 단순 수신만 수행 — 내부망 역유입·보안 취약점 차단.' },
    { title: 'AI는 참고 정보만', body: 'AI는 공개 데이터 기반 참고 정보만 자동 생성 — 최종 판단·조치는 관제사와 관계기관의 사실 확인으로 확정.' }
  ];

  return {
    timestamp: '2026-12-29 11:30 KST',
    regimes: REGIMES,
    tierInfo: TIER_INFO,
    legal: LEGAL,
    principles: PRINCIPLES,
    orgLinks: ORG_LINKS,
    vessels: VESSELS,
    trackA: TRACK_A,
    sectorLabels: SECTOR_LABELS,
    placeLabels: PLACE_LABELS,
    briefing: BRIEFING,
    ops: OPS,
    basemap: { north: 35.31736632923787, south: 34.74161249883172, west: 128.6279296875, east: 129.6826171875 }
  };
})();
