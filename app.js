/* ============================================================
   부산항 VTS · 국제 제재선박 조기 인지 프로토타입 — app.js
   · 런타임 외부 요청 없음 (로컬 베이스맵 이미지 2종 + 로컬 Leaflet + 로컬 데이터)
   · 관제구역 경계: sectors-data.js (법제처 [별표 1] 실제 좌표)
   · 실제 제재선박 15척: data-real.js — 공개 AIS 페이지가 게시한 최종 보고 위치·시각 그대로
     (2026-12-29 KST 조회 · 실시간 자동 갱신 아님)
   · 시연용 가상 선박 9척: data-demo.js — 기본 숨김(OFF), 지도 툴바 토글로 표시
   · 실제 UN 1718 등재 선박 59척: data-un1718.js (UN 원문 PDF 발췌)
   ============================================================ */
(function () {
  'use strict';

  var DEMO = window.VTS_DEMO;
  var FC = window.BUSAN_VTS_SECTORS;
  var UN = window.UN1718;
  var REAL = window.VTS_REAL;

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
     2. 데이터 준비 (실제 최종 위치 + 시연 선박 + 실제 UN 1718)
     ========================================================= */
  var demoById = {};
  var demoItems = DEMO.vessels.map(function (v) {
    demoById[v.id] = v;
    var search = [v.name, v.nameEn, v.imo, v.orgLabel, v.orgs.join(' '), v.sectorLabel, v.type, v.action, v.badge].join(' ').toLowerCase();
    return { key: 'demo:' + v.id, group: 'demo', id: v.id, v: v, tier: v.tier, kind: v.kind, accent: v.accent, search: search };
  });

  var realByImo = {};
  var clusterByImo = {};
  var clusterById = {};
  (REAL.clusters || []).forEach(function (c) {
    clusterById[c.id] = c;
    c.imos.forEach(function (imo) { clusterByImo[imo] = c.id; });
  });
  var realItems = REAL.vessels.map(function (r) {
    realByImo[r.imo] = r;
    var fpTxt = r.fp ? [r.fp.badge, r.fp.short, r.fp.headline, r.fp.lead, r.fp.why, '오탐', 'IMO 오입력'].join(' ') : '';
    var search = [r.name, (r.aliases || []).join(' '), r.imo, r.mmsi, r.callsign, r.flag, r.ship_type, r.orgs.join(' '),
      r.last_area, r.source_name, r.last_seen_utc, '실제 최종 위치', fpTxt].join(' ').toLowerCase();
    return { key: 'real:' + r.imo, group: 'real', r: r, tier: r.tier, search: search };
  });
  var missByImo = {};
  var missItems = (REAL.not_plotted || []).map(function (m) {
    missByImo[m.imo] = m;
    var search = [m.name, (m.aliases || []).join(' '), m.imo, (m.orgs || []).join(' '), m.status, m.note].join(' ').toLowerCase();
    return { key: 'miss:' + m.imo, group: 'miss', m: m, tier: m.tier, search: search };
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
     3. 지도 (Leaflet + 오프라인 베이스맵 이미지 2종)
        - eastasia: 동북아·한반도 (실제 최종 보고 위치)  ← 기본
        - busan:    부산항 관제 1·2·3섹터 (법제처 [별표 1] 경계)
     ========================================================= */
  var mapEl = document.getElementById('map');
  var map = null;
  var viewMode = 'eastasia';
  var showDemo = false;

  var EA = REAL.basemap;
  var eaBounds = L.latLngBounds([EA.south, EA.west], [EA.north, EA.east]);
  var busanBounds = L.latLngBounds([DEMO.basemap.south, DEMO.basemap.west], [DEMO.basemap.north, DEMO.basemap.east]);

  var eastOverlay = null, busanOverlay = null;
  var sectorGroup = null, placeGroup = null, trackLayer = null, demoLayer = null, realLayer = null, busanPinLayer = null;
  var sectorLayers = {}, sectorOn = { sector1: true, sector2: true, sector3: true };

  var secBounds = L.latLngBounds([]);
  FC.features.forEach(function (f) {
    f.geometry.coordinates[0].forEach(function (c) { secBounds.extend([c[1], c[0]]); });
  });
  var S = {};
  FC.features.forEach(function (f) { S[f.properties.id] = f; });

  function fitSectors(animate) {
    if (!map) return;
    map.fitBounds(secBounds, {
      paddingTopLeft: [14, 86],
      paddingBottomRight: [14, 26],
      animate: !!animate,
      duration: 0.35,
      maxZoom: 12.5
    });
  }

  function fitEA(animate) {
    if (!map) return;
    var sz = map.getSize();
    var wide = sz.x >= 700;
    var b = L.latLngBounds([26.0, 117.0], [43.6, 136.8]);
    map.fitBounds(b, {
      paddingTopLeft: wide ? [10, 64] : [6, 62],
      paddingBottomRight: wide ? [10, 30] : [6, 28],
      animate: !!animate,
      duration: 0.35
    });
  }

  function initMap() {
    if (map || !window.L) return;

    map = L.map('map', {
      zoomControl: false,
      attributionControl: false,
      zoomSnap: 0.25,
      zoomDelta: 0.5,
      minZoom: 4,
      maxZoom: 15,
      wheelPxPerZoomLevel: 90,
      maxBoundsViscosity: 1.0,
      fadeAnimation: false,
      zoomAnimation: true,
      markerZoomAnimation: false
    });
    map.setView([36, 126], 5);

    /* ---- 오프라인 베이스맵 2종 ---- */
    eastOverlay = L.imageOverlay('eastasia-basemap.jpg', eaBounds, {
      alt: '동북아·한반도 지도 (Esri World Dark Gray Base, 빌드 시점 로컬 저장)',
      interactive: false
    });
    busanOverlay = L.imageOverlay('busan-basemap.jpg', busanBounds, {
      alt: '부산항 일대 지도 (Esri World Dark Gray Base, 빌드 시점 로컬 저장)',
      interactive: false
    });
    eastOverlay.addTo(map);

    /* ---- 관제섹터 폴리곤 + 섹터 라벨 (부산 보기에서만 표시) ---- */
    sectorGroup = L.layerGroup();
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
      sectorGroup.addLayer(group);
    });

    /* ---- 지명 라벨 (부산 보기에서만 표시) ---- */
    placeGroup = L.layerGroup();
    DEMO.placeLabels.forEach(function (p) {
      L.marker([p.lat, p.lng], {
        icon: L.divIcon({
          className: 'div-anchor',
          html: '<div class="anchor-box"><div class="place-label ' + p.cls + '">' + esc(p.name) + '</div></div>',
          iconSize: [0, 0]
        }),
        interactive: false, keyboard: false, zIndexOffset: 250
      }).addTo(placeGroup);
    });

    /* ---- 예시 유조선 A 항적 (가상 · 부산 보기에서만 표시) ---- */
    trackLayer = L.layerGroup();
    if (DEMO.trackA && DEMO.trackA.length > 1) {
      L.polyline(DEMO.trackA, { color: '#f87171', weight: 2, opacity: 0.92, dashArray: '2 6', lineCap: 'round', interactive: false }).addTo(trackLayer);
      DEMO.trackA.slice(0, -1).forEach(function (p) {
        L.circleMarker(p, { radius: 2.4, stroke: false, fillColor: '#f87171', fillOpacity: 0.95, interactive: false }).addTo(trackLayer);
      });
    }

    /* ---- 시연 선박 마커 9척 (기본 OFF) ---- */
    demoLayer = L.layerGroup();
    DEMO.vessels.forEach(function (v) { addVesselMarker(v); });

    /* ---- 실제 제재선박 레이어 (뷰에 따라 renderRealMarkers가 채움) ---- */
    realLayer = L.layerGroup();
    realLayer.addTo(map);

    /* ---- 부산항 VTS 기준점 (동북아 보기에서만) ---- */
    busanPinLayer = L.layerGroup();
    (function () {
      var P = REAL.busan_pin || { name: '부산항 VTS', lat: 35.10, lon: 129.045 };
      L.marker([P.lat, P.lon], {
        icon: L.divIcon({
          className: 'div-anchor',
          html: '<div class="anchor-box"><span class="vts-pin" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.3"/><path d="M12 7.3V21M5 13H19M4.5 16.5c1.6 2.8 4.3 4.5 7.5 4.5s5.9-1.7 7.5-4.5"/></svg></span><span class="vts-label">' + esc(P.name) + '</span></div>',
          iconSize: [0, 0]
        }),
        interactive: false, keyboard: false, zIndexOffset: 800
      }).addTo(busanPinLayer);
    })();

    /* ---- 지도 조작 버튼 ---- */
    $('#zoom-in').addEventListener('click', function () { map.zoomIn(0.5); });
    $('#zoom-out').addEventListener('click', function () { map.zoomOut(0.5); });
    $('#zoom-reset').addEventListener('click', function () {
      if (viewMode === 'busan') fitSectors(true); else fitEA(true);
    });

    /* ---- 보기 전환 버튼 ---- */
    $('#mv-ea').addEventListener('click', function () { setViewState('eastasia'); });
    $('#mv-busan').addEventListener('click', function () { setViewState('busan'); });
    $('#mv-demo').addEventListener('click', function () {
      showDemo = !showDemo;
      applyDemoLayer();
      buildQuickbar();
      updateViewUi();
    });

    /* ---- 마커 클릭 (위임) ---- */
    mapEl.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('.v-mk') : null;
      if (!btn) return;
      if (btn.dataset.rimo) selectVessel('real:' + btn.dataset.rimo, 'marker');
      else if (btn.dataset.cluster) selectVessel('cluster:' + btn.dataset.cluster, 'marker');
      else if (btn.dataset.vid) selectVessel('demo:' + btn.dataset.vid, 'marker');
    });

    setViewState('eastasia', { silent: true });
  }

  /* ---- 보기 상태 전환 ---- */
  function applyDemoLayer() {
    if (!map || !demoLayer) return;
    if (showDemo) { if (!map.hasLayer(demoLayer)) demoLayer.addTo(map); }
    else if (map.hasLayer(demoLayer)) map.removeLayer(demoLayer);
  }

  function setViewState(mode, opts) {
    opts = opts || {};
    viewMode = (mode === 'busan') ? 'busan' : 'eastasia';
    if (!map) return;
    if (viewMode === 'eastasia') {
      if (map.hasLayer(busanOverlay)) map.removeLayer(busanOverlay);
      if (!map.hasLayer(eastOverlay)) eastOverlay.addTo(map);
      if (map.hasLayer(sectorGroup)) map.removeLayer(sectorGroup);
      if (map.hasLayer(placeGroup)) map.removeLayer(placeGroup);
      if (map.hasLayer(trackLayer)) map.removeLayer(trackLayer);
      if (!map.hasLayer(busanPinLayer)) busanPinLayer.addTo(map);
      map.setMinZoom(4);
      map.setMaxBounds(eaBounds.pad(0.01));
      fitEA(!opts.silent);
    } else {
      if (map.hasLayer(eastOverlay)) map.removeLayer(eastOverlay);
      if (!map.hasLayer(busanOverlay)) busanOverlay.addTo(map);
      if (!map.hasLayer(sectorGroup)) sectorGroup.addTo(map);
      if (!map.hasLayer(placeGroup)) placeGroup.addTo(map);
      if (!map.hasLayer(trackLayer)) trackLayer.addTo(map);
      if (map.hasLayer(busanPinLayer)) map.removeLayer(busanPinLayer);
      map.setMinZoom(9);
      map.setMaxBounds(busanBounds.pad(0.012));
      fitSectors(!opts.silent);
    }
    applyDemoLayer();
    renderRealMarkers();
    updateViewUi();
  }

  function updateViewUi() {
    var bEa = $('#mv-ea'), bBu = $('#mv-busan'), bDemo = $('#mv-demo');
    if (bEa) bEa.setAttribute('aria-pressed', viewMode === 'eastasia' ? 'true' : 'false');
    if (bBu) bBu.setAttribute('aria-pressed', viewMode === 'busan' ? 'true' : 'false');
    if (bDemo) {
      bDemo.setAttribute('aria-pressed', showDemo ? 'true' : 'false');
      bDemo.textContent = '시연용 가상 배치 보기 (' + (showDemo ? 'ON' : 'OFF') + ')';
    }
    var chip = $('#map-chip'), txt = $('#map-chip-text');
    if (chip && txt) {
      chip.classList.remove('mode-real', 'mode-busan', 'mode-demo');
      if (viewMode === 'eastasia') {
        chip.classList.add(showDemo ? 'mode-demo' : 'mode-real');
        txt.textContent = showDemo
          ? '실제 최종 보고 위치 + 시연용 가상 배치 9척 (가상)'
          : '실제 공개 최종 보고 위치 · ' + REAL.vessels.length + '척 · 2026-12-29 조회';
      } else {
        chip.classList.add(showDemo ? 'mode-demo' : 'mode-busan');
        txt.textContent = showDemo
          ? '부산항 관제 1·2·3섹터 · 시연용 가상 선박 9척 표시 중'
          : '부산항 관제 1·2·3섹터 · 법제처 [별표 1] 실제 경계';
      }
    }
    var cbar = $('#sector-chipbar');
    if (cbar) cbar.hidden = (viewMode !== 'busan');
  }

  /* ---- 실제 제재선박 마커 ---- */
  function inBusanBasemap(r) {
    return r.lat >= DEMO.basemap.south && r.lat <= DEMO.basemap.north &&
      r.lon >= DEMO.basemap.west && r.lon <= DEMO.basemap.east;
  }
  function shortSeen(s) {
    var m = /^2026-(\d{2}-\d{2}) (\d{2}:\d{2}) UTC$/.exec(s || '');
    return m ? (m[1] + ' ' + m[2] + ' UTC') : (s || '');
  }

  function labelStyle(o) {
    var st = '';
    if (o.label_dx != null) st += '--dx:' + Number(o.label_dx) + 'px;';
    if (o.label_top != null) st += '--lt:' + Number(o.label_top) + 'px;';
    return st ? ' style="' + st + '"' : '';
  }

  function isFP(r) { return !!(r && r.fp); }

  function realMarkerHtml(r) {
    var fp = isFP(r);
    var tcls = fp ? 'fp' : (r.tier === 1 ? 't1' : 't2');
    var dir = r.label_dir || 'right';
    var aria = esc(r.name + ' — IMO ' + r.imo + ' — ' + (fp ? r.fp.badge : (r.tier === 1 ? '1군 최우선' : '2군 해외 제재')) + ' — 최종 보고 ' + r.last_seen_utc + ' — 상세 보기');
    return '<div class="anchor-box"><button class="v-mk r-mk ' + tcls + '" type="button" data-rimo="' + esc(r.imo) + '" aria-label="' + aria + '">' +
      '<span class="mk-vis"><span class="r-ring"></span><span class="r-core"></span></span>' +
      '<span class="r-code" aria-hidden="true">' + (fp ? '?' : (r.tier === 1 ? '1' : '2')) + '</span>' +
      '<span class="r-label ' + dir + '"' + labelStyle(r) + '>' +
        '<span class="r-name">' + esc(r.name) + (fp ? ' <em class="r-fp">' + esc(r.fp.short) + '</em>' : '') + '</span>' +
        '<span class="r-sub">' + esc(shortSeen(r.last_seen_utc)) + ' · ' + esc(r.source_name) + (fp ? ' · ' + esc(r.fp.badge) : '') + '</span>' +
      '</span>' +
    '</button></div>';
  }

  function addRealMarker(r) {
    L.marker([r.lat, r.lon], {
      icon: L.divIcon({ className: 'div-anchor', html: realMarkerHtml(r), iconSize: [0, 0] }),
      keyboard: false,
      zIndexOffset: isFP(r) ? 650 : (r.tier === 1 ? 660 : 640),
      title: r.name + ' (IMO ' + r.imo + ')' + (isFP(r) ? ' — ' + r.fp.short : '')
    }).addTo(realLayer);
  }

  function clusterMarkerHtml(c) {
    var members = c.imos.map(function (i) { return realByImo[i]; });
    var names = members.map(function (m) { return m.name; }).join(', ');
    var aria = esc(c.label + ' 실제 제재선박 ' + c.imos.length + '척 (' + names + ') — 눌러서 선박 선택');
    var dir = c.label_dir || 'top';
    return '<div class="anchor-box"><button class="v-mk c-mk c-' + esc(c.id) + '" type="button" data-cluster="' + esc(c.id) + '" aria-label="' + aria + '">' +
      '<span class="mk-vis"><span class="c-ring"></span><span class="c-count">' + c.imos.length + '</span></span>' +
      '<span class="r-label ' + dir + '"' + labelStyle(c) + '>' +
        '<span class="r-name">' + esc(c.label) + ' ' + c.imos.length + '척</span>' +
      '</span>' +
    '</button></div>';
  }

  function addClusterMarker(c) {
    L.marker([c.lat, c.lon], {
      icon: L.divIcon({ className: 'div-anchor', html: clusterMarkerHtml(c), iconSize: [0, 0] }),
      keyboard: false,
      zIndexOffset: 690,
      title: c.label + ' ' + c.imos.length + '척'
    }).addTo(realLayer);
  }

  function renderRealMarkers() {
    if (!realLayer) return;
    realLayer.clearLayers();
    if (viewMode === 'busan') {
      REAL.vessels.forEach(function (r) { if (inBusanBasemap(r)) addRealMarker(r); });
      return;
    }
    var seen = {};
    REAL.vessels.forEach(function (r) {
      var cid = clusterByImo[r.imo];
      if (cid) {
        if (seen[cid]) return;
        seen[cid] = true;
        addClusterMarker(clusterById[cid]);
      } else {
        addRealMarker(r);
      }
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
    }).addTo(demoLayer);
  }

  /* ---- 관제섹터 토글 (부산 보기) ---- */
  $$('.sector-chip').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.dataset.sector;
      var on = btn.getAttribute('aria-pressed') === 'true';
      sectorOn[id] = !on;
      btn.setAttribute('aria-pressed', on ? 'false' : 'true');
      if (!map || !sectorLayers[id] || !sectorGroup) return;
      if (on) sectorGroup.removeLayer(sectorLayers[id]); else sectorGroup.addLayer(sectorLayers[id]);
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

  /* ---- 실제 제재선박 상세 ---- */
  function realLinksHtml(r) {
    var out = [];
    out.push('<a class="primary" href="' + esc(r.source_url) + '" target="_blank" rel="noopener">' + esc(r.source_name) + ' 원문 페이지 ↗</a>');
    out.push('<a href="https://www.vesselfinder.com/vessels/details/' + esc(r.imo) + '" target="_blank" rel="noopener">VesselFinder ↗</a>');
    out.push('<a href="https://www.marinetraffic.com/en/ais/details/ships/imo:' + esc(r.imo) + '" target="_blank" rel="noopener">MarineTraffic ↗</a>');
    if (r.un_no) out.push('<a class="wide" href="' + UN.pdfUrl + '" target="_blank" rel="noopener">UN 1718 지정선박 목록 원문(PDF) · No.' + esc(r.un_no) + ' ↗</a>');
    (r.extra_sources || []).forEach(function (s) {
      out.push('<a class="wide" href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.name) + ' ↗</a>');
    });
    return out.join('');
  }

  function listingListHtml(r) {
    return '<ul class="lst">' + r.listings.map(function (l) {
      return '<li><span class="org">' + esc(l.org) + '</span>' +
        '<span class="dt">' + esc(l.date || '—') + ' · ' + esc(l.tier) + '</span>' +
        (l.name ? '<span class="nm">등재명 ' + esc(l.name) + '</span>' : '') +
        (l.note ? '<span class="nm">' + esc(l.note) + '</span>' : '') + '</li>';
    }).join('') + '</ul>';
  }

  function fpBlockHtml(r) {
    var f = r.fp;
    function listBlock(title, arr) {
      return '<div class="fp-sec"><h4>' + esc(title) + '</h4><ul>' +
        (arr || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
    }
    return '<section class="d-fp" role="note" aria-label="오탐 검증 결과">' +
      '<div class="fp-verdict"><span class="fp-ico" aria-hidden="true">!</span><div>' +
        '<b class="fp-head">' + esc(f.headline) + '</b>' +
        '<p class="fp-lead">' + esc(f.lead) + '</p>' +
      '</div></div>' +
      '<div class="fp-grid">' + listBlock(f.listed_title, f.listed) + listBlock(f.observed_title, f.observed) + '</div>' +
      '<div class="fp-why"><h4>' + esc(f.why_title) + '</h4><p>' + esc(f.why) + '</p></div>' +
      '<div class="fp-final"><b>' + esc(f.final_check_title) + '</b>' + esc(f.final_check) + '</div>' +
    '</section>';
  }

  function realDetailHtml(r) {
    var fp = isFP(r);
    var dc = fp ? '#94a3b8' : (r.tier === 1 ? '#f87171' : '#fbbf24');
    var tierCls = fp ? 'chip-fp' : (r.tier === 1 ? 'chip-crimson' : 'chip-amber');
    var tierTxt = fp ? r.fp.badge : (r.tier === 1 ? '1군 · 최우선' : '2군 · 해외 제재');
    var aliasLine = (r.aliases && r.aliases.length) ? (' · 별칭/등재명: ' + r.aliases.join(', ')) : '';
    var orgChips = r.orgs.map(function (o) { return chipHtml(r.tier === 1 ? 'chip-red' : 'chip-amber', o); }).join('');
    var gradeCell = fp ? ('목록상 1군 · OFAC SDN(DPRK4)<br><em>현재 AIS 실선은 오탐 의심 · 검증 제외</em>') : (tierTxt + '<br><em>' + r.orgs.length + '개 기관 등재</em>');

    var cells = [
      ['IMO 번호', '<span class="v mono">' + esc(r.imo) + '</span>'],
      ['MMSI · 호출부호', '<span class="v small mono">' + esc(r.mmsi) + (r.callsign && r.callsign !== '—' ? '<br>' + esc(r.callsign) : '') + '</span>'],
      ['선종', '<span class="v small">' + esc(r.ship_type) + '</span>'],
      ['제원', '<span class="v small">' + esc(r.size) + '</span>'],
      ['선적국 (Flag)', '<span class="v small">' + esc(r.flag) + '</span>'],
      ['제재 등급', '<span class="v small">' + gradeCell + '</span>'],
      ['최종 보고 시각', '<span class="v small">' + esc(r.last_seen_utc) + '<br><em>' + esc(r.last_seen_kst) + '</em></span>'],
      ['최종 보고 위치', '<span class="v small">' + esc(r.pos_label) + '<br><em>' + (r.pos_kind === 'exact' ? '공개 AIS 최종 보고 좌표' : '항만/해역 기준 위치') + '</em></span>'],
      ['해역', '<span class="v small">' + esc(r.last_area) + '</span>'],
      ['속력 · 침로 · 목적지', '<span class="v small">' + esc(r.motion) + '</span>']
    ].map(function (c) {
      return '<div class="cell"><span class="k">' + c[0] + '</span><span class="v">' + c[1] + '</span></div>';
    }).join('');

    var badges = fp
      ? (chipHtml('chip-fp', '오탐 의심 · AIS IMO 오입력') + chipHtml('chip-slate', '목록 등재: OFAC SDN 1군') + orgChips + chipHtml('chip-slate', 'AIS 최종 보고'))
      : (chipHtml('chip-green', '실제 공개 위치') + orgChips + chipHtml('chip-slate', 'AIS 최종 보고'));

    return '' +
      '<div class="d-head" style="--dc:' + dc + '">' +
        '<span class="d-kicker">' + (fp ? '실제 제재선박 팩트체크 · 오탐 의심 (AIS IMO 오입력)' : '실제 제재선박 · 공개 최종 보고 위치 (실시간 자동 갱신 아님)') + '</span>' +
        '<button type="button" class="d-close" data-close aria-label="상세 닫기">×</button>' +
        '<div class="d-title"><h2 class="d-name">' + esc(r.name) + '</h2>' + chipHtml(tierCls, tierTxt) + '</div>' +
        '<div class="d-en">IMO ' + esc(r.imo) + ' · MMSI ' + esc(r.mmsi) + esc(aliasLine) + '</div>' +
        '<div class="d-badges">' + badges + '</div>' +
      '</div>' +
      (fp ? fpBlockHtml(r) : '') +
      '<div class="d-obs">' +
        '<span class="k">최종 보고 위치 · ' + esc(r.last_seen_utc) + ' (' + esc(r.last_seen_kst) + ')</span>' +
        '<span class="v">' + esc(r.pos_label) + '</span>' +
        '<span class="sub">' + esc(r.last_area) + ' · 출처 ' + esc(r.source_name) + '</span>' +
      '</div>' +
      '<p class="d-note ' + (fp ? 'd-note-fp' : 'd-note-real') + '">' + (fp
        ? '※ 아래 좌표·시각은 AIS에 IMO 8909915를 송출한 인천 예인선(EUGENE1HO)의 최종 보고 값입니다 — 북한 EVER GLORY호의 인천 입항으로 해석하지 않습니다. '
        : '※ 공개 AIS 페이지가 게시한 <b>최종 보고</b> 좌표·시각 그대로입니다(2026-12-29 KST 확인). 실시간 자동 갱신이 아니며 실제 현재 위치와 다를 수 있습니다. ') + esc(r.status_note) + '.</p>' +
      '<div class="d-body">' +
        '<dl class="spec-grid">' + cells + '</dl>' +
        '<section class="d-block un-measures"><h3>제재 등재 현황 (' + r.listings.length + '건)</h3>' + listingListHtml(r) + '</section>' +
        '<section class="d-block basis"><h3>국내 법적 근거 · 대응</h3>' +
          '<p class="basis-title">' + esc(r.basis_title) + '</p><p>' + esc(r.basis_text) + '</p>' +
          '<p style="margin-top:6px;font-size:12px;color:#9db0c9">국내법상 조치: ' + esc(r.domestic_basis) + '</p>' +
        '</section>' +
        '<section class="d-block"><h3>위치 이력 · 참고</h3><p>' + esc(r.history) + '</p></section>' +
        '<div class="d-links">' + realLinksHtml(r) + '</div>' +
      '</div>';
  }

  function clusterDetailHtml(c) {
    var members = c.imos.map(function (i) { return realByImo[i]; }).filter(Boolean);
    var list = members.map(function (r) {
      return '<button type="button" class="cl-item t' + r.tier + '" data-realkey="real:' + esc(r.imo) + '">' +
        '<b>' + esc(r.name) + ' <span class="vrow-en">IMO ' + esc(r.imo) + '</span></b>' +
        '<span>' + (r.tier === 1 ? '1군 · 최우선' : '2군 · 해외 제재') + ' · 최종 보고 ' + esc(r.last_seen_utc) + '</span>' +
        '<span>' + esc(r.last_area) + ' · 출처 ' + esc(r.source_name) + '</span>' +
      '</button>';
    }).join('');

    return '' +
      '<div class="d-head" style="--dc:#38bdf8">' +
        '<span class="d-kicker">인접 위치 실제 제재선박 묶음</span>' +
        '<button type="button" class="d-close" data-close aria-label="상세 닫기">×</button>' +
        '<div class="d-title"><h2 class="d-name">' + esc(c.label) + ' ' + members.length + '척</h2></div>' +
        '<div class="d-en">각 선박의 실제 최종 보고 위치가 서로 가까워 지도에서 하나로 묶어 표시합니다.</div>' +
        '<div class="d-badges">' + chipHtml('chip-green', '실제 공개 위치') + chipHtml('chip-slate', '실시간 자동 갱신 아님') + '</div>' +
      '</div>' +
      '<p class="d-note d-note-real">※ 아래에서 선박을 선택하면 해당 선박의 최종 보고 위치·시각·출처와 국내 법적 근거를 확인할 수 있습니다.</p>' +
      '<div class="d-body"><div class="cl-list">' + list + '</div></div>';
  }

  function missDetailHtml(m) {
    var dc = '#94a3b8';
    var cells = [
      ['IMO 번호', '<span class="v mono">' + esc(m.imo) + '</span>'],
      ['제재 등급', '<span class="v small">' + esc(m.tier === 1 ? '1군 · 최우선' : (m.tier === 2 ? '2군 · 해외 제재' : '3군 · 확장 참고')) + '</span>'],
      ['등재 기관', '<span class="v small">' + esc(m.orgs.join(', ')) + '</span>'],
      ['지도 표시', '<span class="v small">' + esc(m.status) + '</span>']
    ].map(function (c) {
      return '<div class="cell"><span class="k">' + c[0] + '</span><span class="v">' + c[1] + '</span></div>';
    }).join('');
    return '' +
      '<div class="d-head" style="--dc:' + dc + '">' +
        '<span class="d-kicker">공개 좌표 미확인 · 지도 미표시 (참고)</span>' +
        '<button type="button" class="d-close" data-close aria-label="상세 닫기">×</button>' +
        '<div class="d-title"><h2 class="d-name">' + esc(m.name) + '</h2>' + chipHtml('chip-slate', m.status) + '</div>' +
        '<div class="d-en">IMO ' + esc(m.imo) + ((m.aliases && m.aliases.length) ? ' · 별칭/등재명: ' + esc(m.aliases.join(', ')) : '') + '</div>' +
      '</div>' +
      '<p class="d-note d-note-demo">※ 날짜가 확인되는 공개 최종 보고 좌표를 찾지 못했거나(또는 지도 범위 밖/선정 외) 지도에 표시하지 않은 선박입니다. 아래 내용은 확인된 사실만 기록했습니다.</p>' +
      '<div class="d-body">' +
        '<dl class="spec-grid">' + cells + '</dl>' +
        '<section class="d-block"><h3>확인 내용</h3><p>' + esc(m.note) + '</p></section>' +
        '<section class="d-block un-measures"><h3>제재 등재 현황 (' + m.listings.length + '건)</h3>' + listingListHtml(m) + '</section>' +
        '<div class="d-links">' +
          '<a class="primary" href="' + esc(m.source_url) + '" target="_blank" rel="noopener">' + esc(m.source_name) + ' ↗</a>' +
          '<a href="https://www.vesselfinder.com/vessels/details/' + esc(m.imo) + '" target="_blank" rel="noopener">VesselFinder ↗</a>' +
          (m.extra_sources || []).map(function (s) { return '<a class="wide" href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.name) + ' ↗</a>'; }).join('') +
        '</div>' +
      '</div>';
  }

  function unDetailHtml(u) {
    var act = unAction(u);
    var measures = u.measureLabels.map(function (m) { return chipHtml('chip-red', m); }).join('');
    if (!measures) measures = chipHtml('chip-slate', 'UN 조치 원문 미기재');
    var hasPortban = u.measures.indexOf('portban') >= 0;
    var flag = u.flag || 'UN 원문 미기재';
    var rl = realByImo[u.imo];
    var posCell = rl
      ? '<span class="v small">' + esc(rl.last_area) + '<br><em>' + esc(rl.last_seen_utc) + ' · ' + esc(rl.source_name) + ' (실제 최종 보고)</em></span>'
      : '<span class="v small">미연동<em> (AIS API 연동 대기)</em></span>';
    var cells = [
      ['IMO 번호', '<span class="v mono">' + esc(u.imo) + '</span>'],
      ['지정일 (UN)', '<span class="v small">' + esc(u.designated.map(isoDate).join(' · ')) + '</span>'],
      ['선종', '<span class="v small">' + esc(unTypeKo(u)) + '</span>'],
      ['선적국 (Flag)', '<span class="v small">' + esc(flag) + '</span>'],
      ['MMSI', '<span class="v mono">' + esc(u.mmsi.length ? u.mmsi.join(', ') : '—') + '</span>'],
      ['호출부호', '<span class="v mono">' + esc(u.callSign || '—') + '</span>'],
      ['UN 목록 번호', '<span class="v mono">No. ' + u.no + '</span>'],
      ['최종 보고 위치', posCell]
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
        '<span class="d-kicker">실제 UN 1718 등재 선박 (원문 발췌)' + (rl ? ' · 실제 최종 보고 위치 확인' : ' — 위치 미연동') + '</span>' +
        '<button type="button" class="d-close" data-close aria-label="상세 닫기">×</button>' +
        '<div class="d-title"><h2 class="d-name">' + esc(u.name) + '</h2>' + chipHtml('chip-red', '1군 · UN 안보리') + '</div>' +
        '<div class="d-en">UN 1718 Designated Vessels List · No. ' + u.no + esc(aliasLine) + '</div>' +
        '<div class="d-badges">' + chipHtml('chip-green', '실제 등재 정보') + chipHtml(act.cls, act.label) + '</div>' +
      '</div>' +
      '<p class="d-note d-note-real">' + (rl
        ? '※ UN 안보리 1718 지정선박 목록 원문 PDF(2026-12-29 다운로드)의 실제 등재 기록입니다. 이 선박은 공개 AIS 최종 보고 위치가 확인되어 「실제 최종 위치」 레이어에 표시됩니다 — 최종 보고 ' + esc(rl.last_seen_utc) + ', ' + esc(rl.pos_label) + ' (' + esc(rl.source_name) + '). 실시간 자동 갱신 아님.'
        : '※ UN 안보리 1718 지정선박 목록 원문 PDF(2026-12-29 다운로드)의 실제 등재 기록입니다. 실시간 AIS API 미연동으로 현재 위치는 표시하지 않으며, 이 선박이 부산항에 있다는 뜻이 아닙니다.') +
      '</p>' +
      '<div class="d-body">' +
        '<dl class="spec-grid">' + cells + '</dl>' +
        (rl ? '<button type="button" class="d-reallink" data-realkey="real:' + esc(u.imo) + '">실제 최종 보고 위치 상세 보기 →</button>' : '') +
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
    } else if (key.indexOf('real:') === 0) {
      var r = realByImo[key.slice(5)];
      if (!r) return;
      html = realDetailHtml(r);
    } else if (key.indexOf('cluster:') === 0) {
      var c = clusterById[key.slice(8)];
      if (!c) return;
      html = clusterDetailHtml(c);
    } else if (key.indexOf('miss:') === 0) {
      var m = missByImo[key.slice(5)];
      if (!m) return;
      html = missDetailHtml(m);
    } else {
      return;
    }
    currentKey = key;
    detailContent.innerHTML = html;
    detailEl.classList.remove('is-empty');

    if (source !== 'init' && !isDesktop()) openDetail();

    if (source !== 'init' && map) {
      if (key.indexOf('demo:') === 0) {
        var d = demoById[key.slice(5)];
        if (d && !map.getBounds().contains([d.lat, d.lng])) {
          if (viewMode !== 'busan') setViewState('busan', { silent: true });
          map.panTo([d.lat, d.lng], { animate: true });
        }
      } else if (key.indexOf('real:') === 0) {
        var rr = realByImo[key.slice(5)];
        if (rr) {
          if (viewMode === 'busan' && !inBusanBasemap(rr)) setViewState('eastasia', { silent: true });
          if (!map.getBounds().contains([rr.lat, rr.lon])) map.panTo([rr.lat, rr.lon], { animate: true });
        }
      } else if (key.indexOf('cluster:') === 0) {
        var cc = clusterById[key.slice(8)];
        if (cc) {
          if (viewMode !== 'eastasia') setViewState('eastasia', { silent: true });
          if (!map.getBounds().contains([cc.lat, cc.lon])) map.panTo([cc.lat, cc.lon], { animate: true });
        }
      }
    }
    markSelection(key);
  }

  function markSelection(key) {
    var k = key || '';
    var kCluster = k.indexOf('real:') === 0 ? clusterByImo[k.slice(5)] : null;
    $$('.v-mk', mapEl).forEach(function (b) {
      var on = false;
      if (b.dataset.vid) on = ('demo:' + b.dataset.vid === k);
      else if (b.dataset.rimo) on = ('real:' + b.dataset.rimo === k) || (!!kCluster && kCluster === b.dataset.cluster);
      else if (b.dataset.cluster) on = ('cluster:' + b.dataset.cluster === k);
      b.classList.toggle('is-sel', on);
    });
    $$('.quick').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.key === key ? 'true' : 'false');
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
    if (e.target.closest && e.target.closest('[data-close]')) { closeDetail(); return; }
    var rk = e.target.closest ? e.target.closest('[data-realkey]') : null;
    if (rk && rk.dataset.realkey) selectVessel(rk.dataset.realkey, 'detail');
  });

  /* =========================================================
     5. 선박 바로가기 (지도 탭)
     ========================================================= */
  function buildQuickbar() {
    var box = document.getElementById('quick-scroll');
    if (!box) return;
    box.innerHTML = '';
    REAL.vessels.forEach(function (r) {
      var btn = el('button', 'quick q-real' + (r.fp ? ' fp' : (r.tier === 2 ? ' t2' : '')));
      btn.type = 'button';
      btn.dataset.key = 'real:' + r.imo;
      btn.setAttribute('aria-pressed', 'false');
      btn.appendChild(el('i'));
      btn.appendChild(document.createTextNode(r.fp ? (r.name + ' · 오탐 의심') : r.name));
      btn.addEventListener('click', function () { selectVessel('real:' + r.imo, 'quick'); });
      box.appendChild(btn);
    });
    if (showDemo) {
      DEMO.vessels.forEach(function (v) {
        var btn = el('button', 'quick q-demo q-' + v.kind);
        btn.type = 'button';
        btn.dataset.key = 'demo:' + v.id;
        btn.setAttribute('aria-pressed', 'false');
        btn.appendChild(el('i'));
        var shortName = v.kind === 'normal' ? v.name.replace(' (예시)', '') : v.name.replace(/^예시 /, '');
        btn.appendChild(document.createTextNode(shortName));
        btn.addEventListener('click', function () { selectVessel('demo:' + v.id, 'quick'); });
        box.appendChild(btn);
      });
    }
    var lbl = document.getElementById('quick-label');
    if (lbl) lbl.textContent = showDemo ? ('선박 선택 (실제 ' + REAL.vessels.length + ' + 시연 ' + DEMO.vessels.length + ')') : ('실제 선박 선택 (' + REAL.vessels.length + ')');
    if (currentKey) markSelection(currentKey);
  }

  /* =========================================================
     6. 제재선박 목록 · 필터 · 검색
     ========================================================= */
  var FILTERS = [
    { id: 'all', label: '전체', test: function () { return true; } },
    { id: 'real', label: '실제 최종 위치', test: function (it) { return it.group === 'real'; } },
    { id: 'fp', label: '오탐 의심', test: function (it) { return it.group === 'real' && !!(it.r && it.r.fp); } },
    { id: 'un', label: '실제 UN 1718', test: function (it) { return it.group === 'un'; } },
    { id: 't1', label: '1군 최우선', test: function (it) { return it.group === 'un' || (it.group === 'real' && it.tier === 1 && !(it.r && it.r.fp)) || (it.group === 'demo' && it.tier === 1); } },
    { id: 't2', label: '2군 우방', test: function (it) { return (it.group === 'real' && it.tier === 2) || (it.group === 'demo' && it.tier === 2); } },
    { id: 't3', label: '3군 확장', test: function (it) { return it.group === 'demo' && it.tier === 3; } },
    { id: 'normal', label: '정상', test: function (it) { return it.group === 'demo' && it.tier === 0; } },
    { id: 'miss', label: '좌표 미확인', test: function (it) { return it.group === 'miss'; } }
  ];
  var filterById = {};
  FILTERS.forEach(function (f) { filterById[f.id] = f; });
  var currentFilter = 'all';
  var searchInput = document.getElementById('v-search');
  var resultsEl = document.getElementById('v-results');
  var countEl = document.getElementById('v-count');
  var allItems = realItems.concat(unItems).concat(demoItems);
  var totalAll = allItems.length;

  function buildFilters() {
    var box = document.getElementById('v-filters');
    box.innerHTML = '';
    FILTERS.forEach(function (f) {
      var pool = (f.id === 'miss') ? missItems : allItems;
      var n = pool.filter(f.test).length;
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

  function makeRealRow(it) {
    var r = it.r;
    var fp = isFP(r);
    var btn = el('button', 'vrow vrow-real' + (fp ? ' vrow-fp' : ''));
    btn.type = 'button';
    btn.dataset.key = it.key;
    var dot = el('span', 'vrow-dot ' + (fp ? 'k-fp' : ('k-real' + (r.tier === 2 ? ' t2' : ''))));
    dot.setAttribute('aria-hidden', 'true');
    btn.appendChild(dot);

    var main = el('span', 'vrow-main');
    var nm = el('span', 'vrow-name', r.name);
    nm.appendChild(el('span', 'vrow-en', 'IMO ' + r.imo + ' · ' + r.flag));
    main.appendChild(nm);
    var meta = el('span', 'vrow-meta');
    meta.appendChild(el('span', 'chip ' + (fp ? 'chip-fp' : (r.tier === 1 ? 'chip-crimson' : 'chip-amber')), fp ? r.fp.badge : (r.tier === 1 ? '1군 · 최우선' : '2군 · 해외 제재')));
    meta.appendChild(el('span', 'chip chip-blue', '출처 ' + r.source_name));
    meta.appendChild(el('span', null, r.last_seen_utc + ' · ' + r.last_area));
    main.appendChild(meta);
    btn.appendChild(main);

    var side = el('span', 'vrow-side');
    side.appendChild(el('span', 'chip ' + (fp ? 'chip-slate' : 'chip-green'), fp ? '목록상 1군 · 검증 제외' : '실제 최종 위치'));
    side.appendChild(el('span', 'vrow-tier', fp ? '오탐 의심' : (r.tier === 1 ? '1군' : '2군')));
    btn.appendChild(side);

    btn.addEventListener('click', function () { setTab('map'); selectVessel(it.key, 'list'); });
    return btn;
  }

  function makeMissRow(it) {
    var m = it.m;
    var btn = el('button', 'vrow vrow-miss');
    btn.type = 'button';
    btn.dataset.key = it.key;
    var dot = el('span', 'vrow-dot k-miss');
    dot.setAttribute('aria-hidden', 'true');
    btn.appendChild(dot);

    var main = el('span', 'vrow-main');
    var nm = el('span', 'vrow-name', m.name);
    nm.appendChild(el('span', 'vrow-en', 'IMO ' + m.imo + ((m.aliases && m.aliases.length) ? ' · ' + m.aliases.join(', ') : '')));
    main.appendChild(nm);
    var meta = el('span', 'vrow-meta');
    meta.appendChild(el('span', 'chip chip-slate', m.status));
    meta.appendChild(el('span', null, (m.orgs || []).join(' · ')));
    main.appendChild(meta);
    btn.appendChild(main);

    var side = el('span', 'vrow-side');
    side.appendChild(el('span', 'chip chip-slate', '지도 미표시'));
    side.appendChild(el('span', 'vrow-tier', m.tier === 1 ? '1군' : '2군'));
    btn.appendChild(side);

    btn.addEventListener('click', function () { setTab('map'); selectVessel(it.key, 'list'); });
    return btn;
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
    var rl = realByImo[u.imo];
    if (rl) meta.appendChild(el('span', 'chip chip-green', '실제 최종 위치 확인'));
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
    var pool = (f.id === 'miss') ? missItems : allItems;
    var matched = pool.filter(function (it) { return f.test(it) && matches(it, q); });
    var reals = matched.filter(function (it) { return it.group === 'real'; });
    var un = matched.filter(function (it) { return it.group === 'un'; });
    var demo = matched.filter(function (it) { return it.group === 'demo'; });
    var miss = matched.filter(function (it) { return it.group === 'miss'; });

    resultsEl.innerHTML = '';
    var shown = matched.length;
    countEl.innerHTML = '표시 <b>' + fmt(shown) + '</b>척 / 전체 <b>' + fmt(totalAll) + '</b>척' +
      (q ? ' · 검색어 “' + esc(q) + '”' : '') + ' · 필터 ' + esc(f.label);

    if (!shown) {
      resultsEl.appendChild(el('p', 'empty-msg', '검색 결과가 없습니다. 선명, IMO 번호(7자리), 제재기관(UN·OFAC·EU·UK 등)으로 검색해 보세요.'));
      return;
    }

    if (reals.length) {
      resultsEl.appendChild(groupHeader('실제 제재선박 — 공개 최종 보고 위치', '2026-12-29 조회 · 선박별 출처 병기 · 실시간 자동 갱신 아님 · EVER GLORY 1척은 오탐 의심(IMO 오입력)으로 검증 표시', reals.length));
      var list0 = el('div', 'v-list');
      reals.forEach(function (it) { list0.appendChild(makeRealRow(it)); });
      resultsEl.appendChild(list0);
    }
    if (un.length) {
      resultsEl.appendChild(groupHeader('실제 UN 1718 등재 선박', 'UN 원문 PDF 발췌 · 위치 확인분은 실제 최종 위치 목록 참조', un.length));
      var list1 = el('div', 'v-list');
      un.forEach(function (it) { list1.appendChild(makeUnRow(it)); });
      resultsEl.appendChild(list1);
    }
    if (demo.length) {
      resultsEl.appendChild(groupHeader('관제구역 시연 선박 (가상)', '시연용 가상 위치 · 지도 툴바 토글로 표시', demo.length));
      var list2 = el('div', 'v-list');
      demo.forEach(function (it) { list2.appendChild(makeDemoRow(it)); });
      resultsEl.appendChild(list2);
    }
    if (miss.length) {
      resultsEl.appendChild(groupHeader('공개 좌표 미확인 · 지도 미표시 (참고)', '날짜 있는 공개 좌표를 확인하지 못했거나 지도 범위 밖·선정 외', miss.length));
      var list3 = el('div', 'v-list');
      miss.forEach(function (it) { list3.appendChild(makeMissRow(it)); });
      resultsEl.appendChild(list3);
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
  buildQuickbar();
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

  // 기본 선택: 데스크톱은 대표 실제 선박(TONG TU / LING HONG)을 바로 보여 준다
  if (isDesktop()) selectVessel('real:9408542', 'init');

  // 마지막으로 보던 탭(기기별 sessionStorage)
  var saved = null;
  try { saved = sessionStorage.getItem('busan-vts-tab'); } catch (e) { /* noop */ }
  if (saved && PANELS[saved] && saved !== 'map') setTab(saved, true);
})();
