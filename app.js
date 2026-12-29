/* ============================================================
   부산항 VTS · 국제 제재선박 조기 인지 프로토타입 — app.js
   · 런타임 외부 요청 없음 (로컬 베이스맵 이미지 + 로컬 Leaflet + 로컬 데이터)
   · 관제구역 경계: sectors-data.js (법제처 [별표 1] 실제 좌표)
   · 지도 선박 9척: 시연용 가상 선박 · 시연용 가상 위치
   · 실제 UN 1718 등재 선박 59척: UN 원문 PDF 발췌 (위치 미연동)
   ============================================================ */
(function () {
  'use strict';

  var DEMO = window.VTS_DEMO;
  var FC = window.BUSAN_VTS_SECTORS;
  var UN = window.UN1718;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmt(n) { return Number(n).toLocaleString('ko-KR'); }
  function pad3(n) { return ('00' + n).slice(-3); }

  var MON = { Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06', Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12' };
  function isoDate(d) {
    var m = /^(\d{2})-(\w{3})-(\d{2})$/.exec(d || '');
    if (!m) return d || '';
    return '20' + m[3] + '-' + (MON[m[2]] || m[2]) + '-' + m[1];
  }
  function isDesktop() { return window.matchMedia('(min-width: 1024px)').matches; }

  /* =========================================================
     1. 탭 전환
     ========================================================= */
  var PANELS = { map: 'panel-map', list: 'panel-list', regimes: 'panel-regimes', brief: 'panel-brief' };
  var tabBtns = $$('.tab');
  var currentTab = 'map';

  function setTab(name, silent) {
    if (!PANELS[name]) name = 'map';
    currentTab = name;
    tabBtns.forEach(function (b) {
      var on = b.dataset.tab === name;
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      if (on) b.removeAttribute('tabindex'); else b.setAttribute('tabindex', '-1');
    });
    Object.keys(PANELS).forEach(function (k) {
      var p = document.getElementById(PANELS[k]);
      if (p) p.hidden = (k !== name);
    });
    if (name === 'map') {
      if (map) { map.invalidateSize(); }
    } else if (!isDesktop()) {
      closeDetail(true);
    }
    if (!silent) {
      try { sessionStorage.setItem('busan-vts-tab', name); } catch (e) { /* noop */ }
    }
  }

  tabBtns.forEach(function (b, i) {
    b.addEventListener('click', function () { setTab(b.dataset.tab); });
    b.addEventListener('keydown', function (e) {
      var dir = e.key === 'ArrowRight' ? 1 : (e.key === 'ArrowLeft' ? -1 : 0);
      if (!dir) return;
      e.preventDefault();
      var next = tabBtns[(i + dir + tabBtns.length) % tabBtns.length];
      next.focus();
      setTab(next.dataset.tab);
    });
  });

  /* =========================================================
     2. 데이터 준비 (시연 선박 + 실제 UN 1718)
     ========================================================= */
  var demoById = {};
  var demoItems = DEMO.vessels.map(function (v) {
    demoById[v.id] = v;
    var search = [v.name, v.nameEn, v.imo, v.orgLabel, v.orgs.join(' '), v.sectorLabel, v.type, v.action, v.badge].join(' ').toLowerCase();
    return { key: 'demo:' + v.id, group: 'demo', id: v.id, v: v, tier: v.tier, kind: v.kind, accent: v.accent, search: search };
  });

  var unByNo = {};
  var TYPE_KO = { 'General Cargo Ship': '일반화물선 (General Cargo Ship)', 'Bulk Carrier': '벌크선 (Bulk Carrier)', 'Chemical Tanker': '케미컬탱커 (Chemical Tanker)', 'Tanker': '유조선 (Tanker)' };
  function unTypeKo(u) {
    if (u.type) return TYPE_KO[u.type] || u.type;
    var t = (u.reasonEn || '').toLowerCase();
    if (t.indexOf('chemical tanker') >= 0) return '케미컬탱커(원문 사유 기준)';
    if (t.indexOf('tanker') >= 0) return '유조선(Tanker) — 원문 사유 기준';
    if (t.indexOf('cargo vessel') >= 0) return '화물선(Cargo) — 원문 사유 기준';
    if (t.indexOf('merchant vessel') >= 0) return '상선(Merchant) — 원문 사유 기준';
    if (t.indexOf('bulk') >= 0) return '벌크선(Bulk) — 원문 사유 기준';
    return 'UN 원문 미기재';
  }
  function unAction(u) {
    if (u.measures.indexOf('portban') >= 0) return { label: '입항금지', cls: 'chip-red' };
    if (u.measures.indexOf('freeze1718') >= 0 || u.measures.indexOf('freeze2321') >= 0 || u.measures.indexOf('omm') >= 0) return { label: '자산동결', cls: 'chip-amber' };
    if (u.measures.indexOf('deflag') >= 0) return { label: '선적 말소', cls: 'chip-slate' };
    return { label: 'UN 지정', cls: 'chip-slate' };
  }
  var unItems = UN.vessels.map(function (u) {
    unByNo[u.no] = u;
    var search = [u.name, u.aliases.join(' '), u.imo, 'UN 1718', u.reasonKo, unTypeKo(u), u.flag, 'UN 안보리'].join(' ').toLowerCase();
    return { key: 'un:' + u.no, group: 'un', no: u.no, u: u, tier: 'un', search: search };
  });

  /* =========================================================
     3. 지도 (Leaflet + 오프라인 베이스맵 이미지)
     ========================================================= */
  var mapEl = document.getElementById('map');
  var map = null, sectorLayers = {}, sectorOn = { sector1: true, sector2: true, sector3: true };
  var secBounds = L.latLngBounds([]);
  FC.features.forEach(function (f) {
    f.geometry.coordinates[0].forEach(function (c) { secBounds.extend([c[1], c[0]]); });
  });
  var S = {};
  FC.features.forEach(function (f) { S[f.properties.id] = f; });

  function fitSectors(animate) {
    if (!map) return;
    map.fitBounds(secBounds, {
      paddingTopLeft: [14, 50],
      paddingBottomRight: [14, 26],
      animate: !!animate,
      duration: 0.35,
      maxZoom: 12.5
    });
  }

  function initMap() {
    if (map || !window.L) return;
    var b = DEMO.basemap;
    var imgBounds = L.latLngBounds([b.south, b.west], [b.north, b.east]);

    map = L.map('map', {
      zoomControl: false,
      attributionControl: false,
      zoomSnap: 0.25,
      zoomDelta: 0.5,
      minZoom: 9,
      maxZoom: 15,
      wheelPxPerZoomLevel: 90,
      maxBoundsViscosity: 1.0,
      fadeAnimation: false,
      zoomAnimation: true,
      markerZoomAnimation: false
    });
    // 레이어를 붙이기 전에 초기 시야를 잡아 둔다 (Leaflet은 setView 이후에만 좌표 변환 가능)
    map.setView([35.06, 129.16], 11);

    L.imageOverlay('busan-basemap.jpg', imgBounds, {
      alt: '부산항 일대 지도 (Esri World Dark Gray Base, 빌드 시점 로컬 저장)',
      interactive: false
    }).addTo(map);

    map.setMaxBounds(imgBounds.pad(0.012));
    var fitImg = map.getBoundsZoom(imgBounds);
    map.setMinZoom(Math.max(9, Math.min(fitImg, 11)));

    /* ---- 관제섹터 폴리곤 (법제처 [별표 1] 실제 좌표) ---- */
    ['sector3', 'sector2', 'sector1'].forEach(function (id) {
      var f = S[id];
      var latlngs = f.geometry.coordinates[0].map(function (c) { return [c[1], c[0]]; });
      var color = f.properties.color;
      var group = L.layerGroup();
      L.polyline(latlngs, { color: color, weight: 7, opacity: 0.10, lineJoin: 'round', interactive: false }).addTo(group);
      L.polygon(latlngs, {
        color: color, weight: 2, opacity: 0.95, dashArray: '7 6', lineCap: 'butt', lineJoin: 'round',
        fillColor: color,
        fillOpacity: id === 'sector3' ? 0.11 : (id === 'sector2' ? 0.15 : 0.14),
        interactive: false
      }).addTo(group);

      var lab = DEMO.sectorLabels.filter(function (s) { return s.id === id; })[0];
      if (lab) {
        var cls = id.replace('sector', 's');
        L.marker([lab.lat, lab.lng], {
          icon: L.divIcon({
            className: 'div-anchor',
            html: '<div class="anchor-box"><div class="sector-tag ' + cls + '"><span class="st-name"><i></i>' + esc(lab.name) + '</span><span class="st-sub">' + esc(lab.sub) + '</span></div></div>',
            iconSize: [0, 0]
          }),
          interactive: false, keyboard: false, zIndexOffset: 300
        }).addTo(group);
      }
      sectorLayers[id] = group;
      group.addTo(map);
    });

    /* ---- 지명 라벨 ---- */
    DEMO.placeLabels.forEach(function (p) {
      L.marker([p.lat, p.lng], {
        icon: L.divIcon({
          className: 'div-anchor',
          html: '<div class="anchor-box"><div class="place-label ' + p.cls + '">' + esc(p.name) + '</div></div>',
          iconSize: [0, 0]
        }),
        interactive: false, keyboard: false, zIndexOffset: 250
      }).addTo(map);
    });

    /* ---- 예시 유조선 A 항적 (가상) ---- */
    if (DEMO.trackA && DEMO.trackA.length > 1) {
      L.polyline(DEMO.trackA, { color: '#f87171', weight: 2, opacity: 0.92, dashArray: '2 6', lineCap: 'round', interactive: false }).addTo(map);
      DEMO.trackA.slice(0, -1).forEach(function (p) {
        L.circleMarker(p, { radius: 2.4, stroke: false, fillColor: '#f87171', fillOpacity: 0.95, interactive: false }).addTo(map);
      });
    }

    /* ---- 시연 선박 마커 9척 ---- */
    DEMO.vessels.forEach(function (v) { addVesselMarker(v); });

    fitSectors(false);
    setTimeout(function () { fitSectors(false); }, 60);

    /* ---- 지도 조작 버튼 ---- */
    $('#zoom-in').addEventListener('click', function () { map.zoomIn(0.5); });
    $('#zoom-out').addEventListener('click', function () { map.zoomOut(0.5); });
    $('#zoom-reset').addEventListener('click', function () { fitSectors(true); });

    /* ---- 마커 클릭 (위임) ---- */
    mapEl.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('.v-mk') : null;
      if (btn && btn.dataset.vid) selectVessel('demo:' + btn.dataset.vid, 'marker');
    });
  }

  function markerHtml(v) {
    var aria = esc(v.name + ' — ' + v.orgLabel + ' — ' + v.action + ' — 상세 보기');
    if (v.kind === 'normal') {
      return '<div class="anchor-box"><button class="v-mk kind-normal" type="button" data-vid="' + v.id + '" aria-label="' + aria + '">' +
        '<span class="mk-vis">' +
          '<span class="v-tri" style="transform:translate(-50%,-50%) rotate(' + v.heading + 'deg)">' +
            '<svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8 L20.4 21.4 L12 17.1 L3.6 21.4 Z" fill="#34d399" stroke="#05121c" stroke-width="1.7" stroke-linejoin="round"/></svg>' +
          '</span>' +
          '<span class="vessel-name">' + esc(v.name) + '</span>' +
        '</span>' +
      '</button></div>';
    }

    var mark;
    if (v.kind === 'priority') {
      mark = '<span class="mk-vis' + (v.accent === 'crimson' ? ' mk-crimson' : '') + '">' +
        '<span class="p-ring"></span><span class="p-core"></span>';
    } else if (v.kind === 'alert') {
      mark = '<span class="mk-vis"><span class="t-ring r2"></span><span class="t-ring r1"></span><span class="t-core"></span>';
    } else {
      mark = '<span class="mk-vis"><span class="c-ring"></span><span class="c-core"></span>';
    }

    var label;
    if (v.kind === 'caution') {
      label = '<span class="v-label ' + v.labelDir + '" style="--gap:' + v.gap + 'px;--top:' + v.top + 'px">' +
        '<span class="vl-single"><span class="vl-name">' + esc(v.name) + '</span><span class="vl-sub">' + esc(v.sub || '') + '</span></span></span>';
    } else if (v.kind === 'priority') {
      label = '<span class="v-label ' + v.labelDir + ' prio" style="--gap:' + v.gap + 'px;--top:' + v.top + 'px">' +
        '<span class="vl-name">' + esc(v.name) + '</span>' +
        '<span class="vl-chips"><span class="vl-chip ' + v.accent + '">' + esc(v.badge) + '</span></span></span>';
    } else {
      label = '<span class="v-label ' + v.labelDir + ' alert" style="--gap:' + v.gap + 'px;--top:' + v.top + 'px">' +
        '<span class="vl-name">' + esc(v.name) + '</span>' +
        '<span class="vl-chips"><span class="vl-chip red">' + esc(v.badge) + '</span><span class="vl-chip amber">목적지 불일치</span></span></span>';
    }

    return '<div class="anchor-box"><button class="v-mk kind-' + v.kind + '" type="button" data-vid="' + v.id + '" aria-label="' + aria + '">' +
      mark + '<span class="v-code" aria-hidden="true">' + esc(v.id) + '</span>' + label + '</span></button></div>';
  }

  function addVesselMarker(v) {
    L.marker([v.lat, v.lng], {
      icon: L.divIcon({ className: 'div-anchor', html: markerHtml(v), iconSize: [0, 0] }),
      keyboard: false,
      zIndexOffset: v.z || 420,
      title: v.name
    }).addTo(map);
  }

  /* ---- 관제섹터 토글 ---- */
  $$('.sector-chip').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.dataset.sector;
      var on = btn.getAttribute('aria-pressed') === 'true';
      sectorOn[id] = !on;
      btn.setAttribute('aria-pressed', on ? 'false' : 'true');
      if (!map || !sectorLayers[id]) return;
      if (on) map.removeLayer(sectorLayers[id]); else sectorLayers[id].addTo(map);
    });
  });

  /* =========================================================
     4. 선박 선택 · 상세 패널 / 모바일 바텀시트
     ========================================================= */
  var detailEl = document.getElementById('detail');
  var detailContent = document.getElementById('detail-content');
  var backdrop = document.getElementById('backdrop');
  var currentKey = null;

  function chipHtml(cls, text) { return '<span class="chip ' + cls + '">' + esc(text) + '</span>'; }

  function tierChipHtml(v) {
    if (v.tier === 1) return '<span class="chip chip-red">1군 · 최우선</span>';
    if (v.tier === 2) return '<span class="chip chip-amber">2군 · 해외 제재</span>';
    if (v.tier === 3) return '<span class="chip chip-orange">3군 · 확장 참고</span>';
    return '<span class="chip chip-green">정상</span>';
  }
  function badgeCls(v) {
    if (v.kind === 'priority') return v.accent === 'crimson' ? 'chip-crimson' : 'chip-red';
    if (v.kind === 'alert') return 'chip-red';
    if (v.kind === 'caution') return 'chip-orange';
    return 'chip-green';
  }

  function demoLinksHtml(v) {
    var vf = 'https://www.vesselfinder.com/vessels?name=' + encodeURIComponent(v.nameEn);
    var out = [
      '<a class="primary" href="' + vf + '" target="_blank" rel="noopener">VesselFinder ↗</a>',
      '<a href="https://www.marinetraffic.com/" target="_blank" rel="noopener">MarineTraffic ↗</a>'
    ];
    v.orgs.forEach(function (o) {
      var l = DEMO.orgLinks[o];
      if (l) out.push('<a href="' + l.url + '" target="_blank" rel="noopener">' + esc(l.label) + ' ↗</a>');
    });
    if (!v.orgs.length) {
      out.push('<a href="https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%84%A0%EB%B0%95%EC%9E%85%EC%B6%9C%ED%95%AD%EB%B2%95" target="_blank" rel="noopener">「선박입출항법」 ↗</a>');
    }
    return out.join('');
  }

  function demoDetailHtml(v) {
    var dc = v.kind === 'priority' ? (v.accent === 'crimson' ? '#fb7185' : '#f87171')
      : v.kind === 'alert' ? '#f87171' : v.kind === 'caution' ? '#f59e0b' : '#34d399';
    var mismatch = v.kind === 'alert';
    var cells = [
      ['IMO 번호', '<span class="v mono">' + esc(v.imo) + ' <em>(예시)</em></span>'],
      ['총톤수', esc(v.gt)],
      ['선종', esc(v.type)],
      ['길이 × 폭', esc(v.dim)],
      ['선적국', esc(v.flag)],
      ['현재 위치', '<span class="v small">' + esc(v.sectorLabel) + '<br><em>시연용 가상 위치</em></span>'],
      ['침로 · 속력', pad3(v.heading) + '° · ' + esc(v.speed)],
      ['신고 목적지', esc(v.dest)]
    ].map(function (c) {
      return '<div class="cell"><span class="k">' + c[0] + '</span><span class="v">' + c[1] + '</span></div>';
    }).join('');

    return '' +
      '<div class="d-head" style="--dc:' + dc + '">' +
        '<span class="d-kicker">시연 선박 상세 · 가상 데이터</span>' +
        '<button type="button" class="d-close" data-close aria-label="상세 닫기">×</button>' +
        '<div class="d-title"><h2 class="d-name">' + esc(v.name) + '</h2>' + tierChipHtml(v) + '</div>' +
        '<div class="d-en">' + esc(v.nameEn) + '</div>' +
        '<div class="d-badges">' + chipHtml(badgeCls(v), v.badge) +
          (mismatch ? chipHtml('chip-amber', '목적지 불일치') : '') +
          chipHtml('chip-slate', '조치 · ' + v.action) + '</div>' +
      '</div>' +
      '<p class="d-note d-note-demo">※ 시연용 가상 선박 · 시연용 가상 위치입니다. 실시간 AIS·입출항 API 미연동 시연 단계로 실제 선박·실제 위치가 아닙니다.</p>' +
      '<div class="d-body">' +
        '<div class="d-top">' +
          (v.thumb ? '<img class="d-thumb" src="' + esc(v.thumb) + '" alt="예시 선박 썸네일 (가상)">' : '') +
          '<div class="d-route">' +
            '<span class="k">신고 목적지</span><b>' + esc(v.dest) + '</b>' +
            '<span class="arr">→</span>' +
            '<span class="k">항적</span><b class="' + (mismatch ? 'amber' : '') + '">' + esc(v.track) + '</b>' +
            (mismatch ? '<span class="mismatch">' + chipHtml('chip-amber', '목적지 불일치 — 신고 목적지와 항적이 다름') + '</span>' : '') +
          '</div>' +
        '</div>' +
        '<dl class="spec-grid">' + cells + '</dl>' +
        '<section class="d-block basis"><h3>국내 법적 근거 · 대응</h3>' +
          '<p class="basis-title">' + esc(v.basisTitle) + '</p><p>' + esc(v.basisText) + '</p>' +
          '<p style="margin-top:6px;font-size:12px;color:#9db0c9">조치: ' + esc(v.actionText) + '</p>' +
        '</section>' +
        '<section class="d-block ai"><h3>AI 위험 요약</h3><p>' + esc(v.ai) + '</p></section>' +
        '<div class="d-links">' + demoLinksHtml(v) + '</div>' +
      '</div>';
  }

  function unDetailHtml(u) {
    var act = unAction(u);
    var measures = u.measureLabels.map(function (m) { return chipHtml('chip-red', m); }).join('');
    if (!measures) measures = chipHtml('chip-slate', 'UN 조치 원문 미기재');
    var hasPortban = u.measures.indexOf('portban') >= 0;
    var flag = u.flag || 'UN 원문 미기재';
    var cells = [
      ['IMO 번호', '<span class="v mono">' + esc(u.imo) + '</span>'],
      ['지정일 (UN)', '<span class="v small">' + esc(u.designated.map(isoDate).join(' · ')) + '</span>'],
      ['선종', '<span class="v small">' + esc(unTypeKo(u)) + '</span>'],
      ['선적국 (Flag)', '<span class="v small">' + esc(flag) + '</span>'],
      ['MMSI', '<span class="v mono">' + esc(u.mmsi.length ? u.mmsi.join(', ') : '—') + '</span>'],
      ['호출부호', '<span class="v mono">' + esc(u.callSign || '—') + '</span>'],
      ['UN 목록 번호', '<span class="v mono">No. ' + u.no + '</span>'],
      ['현재 위치', '<span class="v small">미연동<em> (AIS API 연동 대기)</em></span>']
    ].map(function (c) {
      return '<div class="cell"><span class="k">' + c[0] + '</span><span class="v">' + c[1] + '</span></div>';
    }).join('');

    var vf = /^\d{7}$/.test(u.imo)
      ? 'https://www.vesselfinder.com/vessels/details/' + u.imo
      : 'https://www.vesselfinder.com/vessels?name=' + encodeURIComponent(u.name);
    var mt = /^\d{7}$/.test(u.imo)
      ? 'https://www.marinetraffic.com/en/ais/details/ships/imo:' + u.imo
      : 'https://www.marinetraffic.com/';

    var aliasLine = u.aliases.length ? (' · 별칭: ' + u.aliases.join(', ')) : '';

    return '' +
      '<div class="d-head" style="--dc:#f87171">' +
        '<span class="d-kicker">실제 UN 1718 등재 선박 (원문 발췌) — 위치 미연동</span>' +
        '<button type="button" class="d-close" data-close aria-label="상세 닫기">×</button>' +
        '<div class="d-title"><h2 class="d-name">' + esc(u.name) + '</h2>' + chipHtml('chip-red', '1군 · UN 안보리') + '</div>' +
        '<div class="d-en">UN 1718 Designated Vessels List · No. ' + u.no + esc(aliasLine) + '</div>' +
        '<div class="d-badges">' + chipHtml('chip-green', '실제 등재 정보') + chipHtml(act.cls, act.label) + '</div>' +
      '</div>' +
      '<p class="d-note d-note-real">※ UN 안보리 1718 지정선박 목록 원문 PDF(2026-12-29 다운로드)의 실제 등재 기록입니다. 실시간 AIS API 미연동으로 현재 위치는 표시하지 않으며, 이 선박이 부산항에 있다는 뜻이 아닙니다.</p>' +
      '<div class="d-body">' +
        '<dl class="spec-grid">' + cells + '</dl>' +
        '<section class="d-block un-measures"><h3>UN 적용 조치</h3><div class="d-measures">' + measures + '</div></section>' +
        '<section class="d-block basis"><h3>국내 법적 근거 · 대응</h3>' +
          '<p class="basis-title">UN 안보리 결의 2270·2397호</p>' +
          '<p>회원국 입항금지 의무 — 원칙적 입항 금지(긴급·출항지 복귀 등 예외 제외). ' +
          (hasPortban
            ? '이 선박은 2371(2017)·2375(2017) ¶6 입항금지 조치 대상으로 원문에 표시되어 있음.'
            : '이 기록에는 ¶6 입항금지 조치가 별도로 표시되어 있지 않음 — UN 지정 조치(자산동결·선적 말소 등)를 확인하고 입항 전 관계기관과 협의.') +
          '</p>' +
        '</section>' +
        '<section class="d-block ai"><h3>지정 사유 요약 (자동 분류)</h3><p>' + esc(u.reasonKo) + '</p>' +
          (u.reasonEn ? '<div class="d-quote"><b>UN 원문 (Other information)</b>' + esc(u.reasonEn) + '</div>' : '') +
        '</section>' +
        '<div class="d-links">' +
          '<a class="primary" href="' + vf + '" target="_blank" rel="noopener">VesselFinder ↗</a>' +
          '<a href="' + mt + '" target="_blank" rel="noopener">MarineTraffic ↗</a>' +
          '<a class="wide" href="' + UN.pdfUrl + '" target="_blank" rel="noopener">UN 1718 지정선박 목록 원문(PDF) ↗</a>' +
        '</div>' +
      '</div>';
  }

  function selectVessel(key, source) {
    var html = '';
    if (key.indexOf('demo:') === 0) {
      var v = demoById[key.slice(5)];
      if (!v) return;
      html = demoDetailHtml(v);
    } else if (key.indexOf('un:') === 0) {
      var u = unByNo[Number(key.slice(3))];
      if (!u) return;
      html = unDetailHtml(u);
    } else {
      return;
    }
    currentKey = key;
    detailContent.innerHTML = html;
    detailEl.classList.remove('is-empty');
    markSelection(key);

    if (source !== 'init' && !isDesktop()) openDetail();

    if (source !== 'init' && key.indexOf('demo:') === 0 && map) {
      var d = demoById[key.slice(5)];
      if (d && !map.getBounds().contains([d.lat, d.lng])) map.panTo([d.lat, d.lng], { animate: true });
    }
  }

  function markSelection(key) {
    $$('.v-mk', mapEl).forEach(function (b) {
      b.classList.toggle('is-sel', 'demo:' + b.dataset.vid === key);
    });
    $$('.quick').forEach(function (b) {
      b.setAttribute('aria-pressed', 'demo:' + b.dataset.vid === key ? 'true' : 'false');
    });
    $$('.vrow').forEach(function (b) {
      if (b.dataset.key === key) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    });
  }

  function openDetail() {
    detailEl.classList.remove('is-empty');
    detailEl.classList.add('is-open');
    backdrop.hidden = false;
    document.body.classList.add('sheet-open');
  }

  function closeDetail(force) {
    if (isDesktop() && !force) return;
    detailEl.classList.remove('is-open');
    backdrop.hidden = true;
    document.body.classList.remove('sheet-open');
    if (!isDesktop()) {
      detailEl.classList.add('is-empty');
      currentKey = null;
      markSelection(null);
    }
  }

  backdrop.addEventListener('click', function () { closeDetail(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && detailEl.classList.contains('is-open')) closeDetail();
  });
  detailContent.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('[data-close]')) closeDetail();
  });

  /* =========================================================
     5. 선박 바로가기 (지도 탭)
     ========================================================= */
  (function buildQuickbar() {
    var box = document.getElementById('quick-scroll');
    DEMO.vessels.forEach(function (v) {
      var btn = el('button', 'quick q-' + v.kind);
      btn.type = 'button';
      btn.dataset.vid = v.id;
      btn.setAttribute('aria-pressed', 'false');
      btn.appendChild(el('i'));
      var shortName = v.kind === 'normal' ? v.name.replace(' (예시)', '') : v.name.replace(/^예시 /, '');
      btn.appendChild(document.createTextNode(shortName));
      btn.addEventListener('click', function () { selectVessel('demo:' + v.id, 'quick'); });
      box.appendChild(btn);
    });
  })();

  /* =========================================================
     6. 제재선박 목록 · 필터 · 검색
     ========================================================= */
  var FILTERS = [
    { id: 'all', label: '전체', test: function () { return true; } },
    { id: 't1', label: '1군 최우선', test: function (it) { return it.group === 'demo' && it.tier === 1; } },
    { id: 't2', label: '2군 우방', test: function (it) { return it.group === 'demo' && it.tier === 2; } },
    { id: 't3', label: '3군 확장', test: function (it) { return it.group === 'demo' && it.tier === 3; } },
    { id: 'normal', label: '정상', test: function (it) { return it.group === 'demo' && it.tier === 0; } },
    { id: 'un', label: '실제 UN 1718', test: function (it) { return it.group === 'un'; } }
  ];
  var filterById = {};
  FILTERS.forEach(function (f) { filterById[f.id] = f; });
  var currentFilter = 'all';
  var searchInput = document.getElementById('v-search');
  var resultsEl = document.getElementById('v-results');
  var countEl = document.getElementById('v-count');
  var allItems = demoItems.concat(unItems);
  var totalAll = allItems.length;

  function buildFilters() {
    var box = document.getElementById('v-filters');
    box.innerHTML = '';
    FILTERS.forEach(function (f) {
      var n = allItems.filter(f.test).length;
      var b = el('button', 'filter');
      b.type = 'button';
      b.dataset.filter = f.id;
      b.setAttribute('aria-pressed', f.id === currentFilter ? 'true' : 'false');
      b.appendChild(document.createTextNode(f.label));
      var sm = el('small', null, fmt(n));
      b.appendChild(sm);
      b.addEventListener('click', function () {
        currentFilter = f.id;
        $$('.filter', box).forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.filter === f.id ? 'true' : 'false'); });
        renderList();
      });
      box.appendChild(b);
    });
    var tcount = document.getElementById('tcount-list');
    if (tcount) tcount.textContent = fmt(totalAll);
  }

  function matches(it, q) {
    if (!q) return true;
    return it.search.indexOf(q) >= 0;
  }

  function makeDemoRow(it) {
    var v = it.v;
    var btn = el('button', 'vrow');
    btn.type = 'button';
    btn.dataset.key = it.key;
    var dot = el('span', 'vrow-dot k-' + v.kind + (v.accent === 'crimson' ? ' crimson' : ''));
    dot.setAttribute('aria-hidden', 'true');
    btn.appendChild(dot);

    var main = el('span', 'vrow-main');
    var nm = el('span', 'vrow-name', v.name);
    nm.appendChild(el('span', 'vrow-en', v.nameEn));
    main.appendChild(nm);
    var meta = el('span', 'vrow-meta');
    var c = el('span', 'chip ' + badgeCls(v), v.badge);
    meta.appendChild(c);
    meta.appendChild(el('span', null, v.sectorLabel + ' · 시연용 가상 위치'));
    main.appendChild(meta);
    btn.appendChild(main);

    var side = el('span', 'vrow-side');
    side.appendChild(el('span', 'chip ' + (v.kind === 'normal' ? 'chip-green' : v.tier === 1 ? 'chip-red' : 'chip-slate'), v.action));
    side.appendChild(el('span', 'vrow-tier', v.tier === 1 ? '1군' : v.tier === 2 ? '2군' : v.tier === 3 ? '3군' : '정상'));
    btn.appendChild(side);

    btn.addEventListener('click', function () { setTab('map'); selectVessel(it.key, 'list'); });
    return btn;
  }

  function makeUnRow(it) {
    var u = it.u;
    var act = unAction(u);
    var btn = el('button', 'vrow vrow-un');
    btn.type = 'button';
    btn.dataset.key = it.key;
    var dot = el('span', 'vrow-dot k-un');
    dot.setAttribute('aria-hidden', 'true');
    btn.appendChild(dot);

    var main = el('span', 'vrow-main');
    var nm = el('span', 'vrow-name', u.name);
    nm.appendChild(el('span', 'vrow-en', /^\d{7}$/.test(u.imo) ? 'IMO ' + u.imo : 'IMO 미보유'));
    main.appendChild(nm);
    var meta = el('span', 'vrow-meta');
    meta.appendChild(el('span', 'chip chip-red', 'UN 안보리'));
    meta.appendChild(el('span', null, 'UN 1718 지정 ' + u.designated.map(isoDate).join(' / ') + ' · ' + u.reasonKo));
    main.appendChild(meta);
    btn.appendChild(main);

    var side = el('span', 'vrow-side');
    side.appendChild(el('span', 'chip ' + act.cls, act.label));
    side.appendChild(el('span', 'vrow-tier', '1군'));
    btn.appendChild(side);

    btn.addEventListener('click', function () { setTab('map'); selectVessel(it.key, 'list'); });
    return btn;
  }

  function groupHeader(title, sub, n) {
    var h = el('div', 'group-head');
    h.appendChild(el('h3', null, title));
    h.appendChild(el('span', 'g-count', fmt(n) + '척'));
    h.appendChild(el('span', 'g-sub', sub));
    return h;
  }

  function renderList() {
    var q = (searchInput.value || '').trim().toLowerCase();
    var f = filterById[currentFilter] || FILTERS[0];
    var demo = demoItems.filter(function (it) { return f.test(it) && matches(it, q); });
    var un = unItems.filter(function (it) { return f.test(it) && matches(it, q); });

    resultsEl.innerHTML = '';
    var shown = demo.length + un.length;
    countEl.innerHTML = '표시 <b>' + fmt(shown) + '</b>척 / 전체 <b>' + fmt(totalAll) + '</b>척' +
      (q ? ' · 검색어 “' + esc(q) + '”' : '') + ' · 필터 ' + esc(f.label);

    if (!shown) {
      resultsEl.appendChild(el('p', 'empty-msg', '검색 결과가 없습니다. 선명, IMO 번호(7자리), 제재기관(UN·OFAC·EU·UK 등)으로 검색해 보세요.'));
      return;
    }

    if (demo.length) {
      resultsEl.appendChild(groupHeader('관제구역 시연 선박 (가상)', '지도 연동 · 시연용 가상 위치 · 가상 IMO', demo.length));
      var list1 = el('div', 'v-list');
      demo.forEach(function (it) { list1.appendChild(makeDemoRow(it)); });
      resultsEl.appendChild(list1);
    }
    if (un.length) {
      resultsEl.appendChild(groupHeader('실제 UN 1718 등재 선박', 'UN 원문 PDF 발췌 · 위치 미연동 (AIS API 연동 대기)', un.length));
      var list2 = el('div', 'v-list');
      un.forEach(function (it) { list2.appendChild(makeUnRow(it)); });
      resultsEl.appendChild(list2);
    }
    if (currentKey) markSelection(currentKey);
  }

  searchInput.addEventListener('input', renderList);

  /* =========================================================
     7. 7대 제재체계 · 법적 근거 탭
     ========================================================= */
  function renderRegimes() {
    var max = Math.max.apply(null, DEMO.regimes.map(function (r) { return r.count; }));
    var sum = DEMO.regimes.reduce(function (a, r) { return a + r.count; }, 0);
    document.getElementById('chart-sum').textContent = fmt(sum);

    var groups = [
      { tier: 1, ids: ['un', 'kr'], note: '직접 통제 — 입항금지 · 사전허가 (국내법적 효력)' },
      { tier: 2, ids: ['us', 'eu', 'uk'], note: '핵심 참고 — 세컨더리 제재 대응' },
      { tier: 3, ids: ['ca', 'au'], note: '확장 참고 — 국제 공조 · 동향 모니터링' }
    ];
    var barsHtml = groups.map(function (g) {
      var rows = g.ids.map(function (id) {
        var r = DEMO.regimes.filter(function (x) { return x.id === id; })[0];
        var w = Math.max(1.2, (r.count / max) * 100).toFixed(1);
        return '<div class="bar-row">' +
          '<span class="bar-name">' + esc(r.name) + '</span>' +
          '<div class="bar-track"><i class="bar-fill" style="width:' + w + '%;background:' + r.color + '"></i></div>' +
          '<span class="bar-val">' + fmt(r.count) + '척</span>' +
        '</div>';
      }).join('');
      return '<div class="bar-group"><div class="bar-group-label">' + esc(DEMO.tierInfo[g.tier].title) +
        '<span>' + esc(g.note) + '</span></div>' + rows + '</div>';
    }).join('');
    document.getElementById('bars').innerHTML = barsHtml;

    var tierChip = { 1: 'chip-red', 2: 'chip-amber', 3: 'chip-orange' };
    document.getElementById('regime-list').innerHTML = DEMO.regimes.map(function (r) {
      return '<article class="regime" style="--rc:' + r.color + '">' +
        '<div class="regime-top">' + chipHtml(tierChip[r.tier], r.tier + '군') +
          '<span class="regime-name">' + esc(r.name) + '</span>' +
          '<span class="regime-count">' + fmt(r.count) + '척</span></div>' +
        '<dl>' +
          '<div><dt>지정 근거</dt><dd>' + esc(r.basis) + '</dd></div>' +
          '<div><dt>주요 대상</dt><dd>' + esc(r.target) + '</dd></div>' +
          '<div><dt>국내 효력</dt><dd class="effect">' + esc(r.effect) + '</dd></div>' +
        '</dl>' +
      '</article>';
    }).join('');

    var legalChip = { un: 'chip-red', kr: 'chip-crimson', sec: 'chip-amber', icpo: 'chip-slate' };
    document.getElementById('legal-list').innerHTML = DEMO.legal.map(function (l) {
      return '<article class="legal">' +
        '<div class="legal-top">' + chipHtml(legalChip[l.key] || 'chip-slate', l.tag) + '<h3>' + esc(l.title) + '</h3></div>' +
        '<p>' + esc(l.body) + '</p>' +
        '<span class="src">근거: ' + esc(l.src) + '</span>' +
      '</article>';
    }).join('');

    var prChip = ['chip-red', 'chip-amber', 'chip-orange'];
    document.getElementById('principles').innerHTML = DEMO.principles.map(function (p, i) {
      return '<article class="principle">' +
        '<div class="p-head">' + chipHtml(prChip[i] || 'chip-slate', p.tag) + '<span class="p-target">' + esc(p.target) + '</span></div>' +
        '<div class="p-action">' + esc(p.action) + '</div>' +
        '<div class="p-basis">' + esc(p.basis) + '</div>' +
      '</article>';
    }).join('');
  }

  /* =========================================================
     8. AI 아침 브리핑 예시 탭
     ========================================================= */
  function renderBriefing() {
    var B = DEMO.briefing;
    document.getElementById('brief-when').textContent = B.when;
    document.getElementById('brief-subject').textContent = B.subject;
    document.getElementById('brief-meta').innerHTML =
      '<span><b>보낸사람</b> ' + esc(B.from) + '</span>' +
      '<span><b>받는사람</b> ' + esc(B.to) + '</span>';
    document.getElementById('brief-bullets').innerHTML = B.bullets.map(function (b) {
      return '<li class="b-' + b.tone + '">' + b.html + '</li>';
    }).join('');

    var tb = document.getElementById('brief-rows');
    tb.innerHTML = '';
    B.rows.forEach(function (r) {
      var tr = el('tr');
      var td1 = el('td');
      td1.appendChild(el('span', 'grade ' + r.cls, r.grade));
      tr.appendChild(td1);
      tr.appendChild(el('td', 'nm', r.name));
      tr.appendChild(el('td', null, r.org));
      tr.appendChild(el('td', null, r.sector));
      tr.appendChild(el('td', 'act', r.action));
      tb.appendChild(tr);
    });

    document.getElementById('brief-attach').innerHTML =
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#8fb0d4" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M21 11.5l-8.2 8.2a5 5 0 0 1-7.1-7.1l8.5-8.5a3.4 3.4 0 0 1 4.8 4.8l-8.5 8.5a1.8 1.8 0 0 1-2.5-2.5l7.8-7.8"/></svg>' +
      '<span>첨부 · ' + esc(B.attachment) + '</span>';

    document.getElementById('ops-grid').innerHTML = DEMO.ops.map(function (o) {
      return '<article class="op"><h3>' + esc(o.title) + '</h3><p>' + esc(o.body) + '</p></article>';
    }).join('');
  }

  /* =========================================================
     9. 초기화
     ========================================================= */
  initMap();
  buildFilters();
  renderList();
  renderRegimes();
  renderBriefing();

  // 화면 폭 경계(데스크톱 ↔ 모바일) 변화 처리
  var mq = window.matchMedia('(min-width: 1024px)');
  function onMqChange(e) {
    if (e.matches) {
      detailEl.classList.remove('is-open');
      backdrop.hidden = true;
      document.body.classList.remove('sheet-open');
      if (currentKey) detailEl.classList.remove('is-empty');
    } else if (currentKey) {
      openDetail();
    }
  }
  if (mq.addEventListener) mq.addEventListener('change', onMqChange);
  else if (mq.addListener) mq.addListener(onMqChange);

  // 기본 선택: 데스크톱은 대표 경보 선박(A)을 바로 보여 준다
  if (isDesktop()) selectVessel('demo:A', 'init');

  // 마지막으로 보던 탭(기기별 sessionStorage)
  var saved = null;
  try { saved = sessionStorage.getItem('busan-vts-tab'); } catch (e) { /* noop */ }
  if (saved && PANELS[saved] && saved !== 'map') setTab(saved, true);
})();
