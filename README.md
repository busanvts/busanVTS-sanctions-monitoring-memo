# 부산항 VTS 제재선박 프로토타입 (오프라인 인터랙티브 웹페이지)

**「공공빅데이터·AI 기반 국제 제재선박 조기 인지 API 구축」** — 실제 제재선박의 **공개 최종 보고 위치**와 부산항 VTS 관제 1·2·3섹터(부산신항 제외)를 함께 보여 주는 시연용 프로토타입.

- 상태 배너: `실제 공개 최종 보고 위치 반영 (2026-12-29 기준 · 실시간 자동 갱신 아님 · AIS API 연동 대기)`
- 기본 지도 보기: **`동북아·한반도 (실제 최종 위치)`** — 실제 제재선박 15척의 공개 최종 보고 위치 + 부산항 VTS 기준점
- 두 번째 보기: **`부산항 관제 1·2·3섹터`** — 법제처 [별표 1] 실제 경계 고해상 `busan-basemap.jpg`
- `시연용 가상 배치 보기 (OFF)` 토글: 켜면 기존 시연용 가상 선박 9척이 표시됨(기본 숨김)
- **런타임 외부 요청 0건** — 오프라인 베이스맵 2종·Leaflet·Pretendard·데이터가 모두 이 폴더 안에 있음 (외부 요청 차단 상태에서 검증)
- Pickle Mini-App 등록은 아직 하지 않았습니다(메인 어시스턴트가 `mini-app update`로 반영).

## 파일 구성

| 파일 | 크기 | 내용 |
|---|---:|---|
| `index.html` | 16.6 KB | 페이지 골격 |
| `style.css` | 54 KB | 반응형 스타일(모바일 우선, ≥1024px 지도+상세 2단) |
| `app.js` | 64 KB | Leaflet 지도(보기 전환 2종)·탭·필터·검색·상세 시트 로직 |
| `data-real.js` | 61 KB | **실제 제재선박 15척의 공개 최종 보고 위치·시각·출처·등재 현황** + 묶음 2곳 + 미표시 11척 기록 |
| `data-demo.js` | 19 KB | 시연용 가상 선박 9척·7대 제재체계 집계·법적 근거·브리핑 예시 |
| `data-un1718.js` | 34 KB | **실제** UN 안보리 1718 지정선박 목록 59척(원문 PDF 발췌) |
| `sectors-data.js` | 2.7 KB | 법제처 「선박교통관제에 관한 규정」 [별표 1] 실제 WGS-84 경계(관제1 35점·관제2 22점·관제3 8점) |
| `busan_vts_sectors.geojson` | 6.4 KB | 위 경계의 GeoJSON 원본(참고 보관) |
| `eastasia-basemap.jpg` | 2816×1536, 67 KB | **동북아 오프라인 베이스맵** — Esri World Dark Gray Base z6 타일 66장(빌드 시점 1회 다운로드), 범위 N 48.92°~S 21.94°, W 95.625°~E 157.5° |
| `busan-basemap.jpg` | 6144×4096, 653 KB | **부산항 오프라인 베이스맵** — Esri World Dark Gray Base z13 타일 384장 |
| `tanker-thumb.png` | 160 KB | 유조선 썸네일 |
| `vendor/leaflet/` | 162 KB | Leaflet 1.9.4 로컬 번들 |
| `vendor/fonts/PretendardVariable.woff2` | 2.0 MB | Pretendard 가변 폰트 로컬 |

## 실제 제재선박 15척 — 공개 최종 보고 위치 (2026-12-29 KST 조회)

| # | 선명(등재명) | IMO | 등급 | 최종 보고 (UTC) | 좌표 | 해역 | 출처 |
|---|---|---|---|---:|---|---|---|
| R01 | **TONG TU** (LING HONG) | 9408542 | 2군 | 2026-12-29 04:33 | 35.1566°N, 120.3881°E | 중국 동지커우 동남 74 km · 14.0 kn · KOZMINO | Shipfinder (Wingo·Shiptrail·TankerMap 교차 확인) |
| R02 | **CHONG CHON GANG** (TONG HUNG SAN) | 7937317 | 1군 | 2024-06-20 01:46 | 38.6960°N, 125.3000°E | 북한 진남포 외항 6해리 · 정박(0 kn) | ShipInfo |
| R03 | **CHON MYONG 1** | 8712362 | 1군 | 2026-06-14 07:05 | 39.1596°N, 127.4680°E | 북한 원산항 인근 · 0.1 kn | ShipInfo (Goradar 교차 확인) |
| R04 | AN SAN 1 (UN PHA 3) | 7303803 | 1군 | 2026-12-19 02:06 | 38.1644°N, 123.8443°E | 황해 · 룡기포 서방 43해리 · 7.0 kn | ShipInfo |
| R05 | SAM MA 2 | 8106496 | 1군 | 2026-12-14 03:09 | 26.8325°N, 120.4190°E | 중국 푸젠 산사 연안 12해리 · 5.2 kn | ShipInfo |
| R06 | SAM JONG 2 (YU JONG 3) | 7408873 | 1군 | 2026-12-02 16:40 | 38.7003°N, 125.0696°E | 북한 남포 외항 반장 인근 12해리 · 0.1 kn | ShipInfo |
| R07 | KUM UN SAN 3 (PU RYONG) | 8705539 | 1군 | 2025-06-09 08:47 | 38.6829°N, 125.3014°E | 북한 진남포 외항 6해리 · 정박(0 kn) | ShipInfo |
| R08 | **EVER GLORY** (EUGENE1HO) — **오탐 의심 · AIS IMO 오입력** | 8909915 | 목록상 1군(OFAC SDN) · 실선 검증 제외 | 2026-12-28 23:44 | 37.4534°N, 126.6112°E | 인천항 묘박지 인근 · 0 kn (AIS 선명 EUGENE1HO · 대한민국 예인선 30 m × 10 m) | Fleetwatch (Sanctir) |
| R09 | NEW KONK | 9036387 | 1군 | 2026-03-28 11:48 | 35.1124°N, 129.2420°E | 부산 남방 5해리(관제1섹터 내부) · 6.6 kn | ShipInfo |
| R10 | LACONIA (PIROP / STARLIT) | 9257022 | 2군 | 2026-12-28 21:01 | 34.9998°N, 129.6833°E | 대한해협 · 부산 남동쪽 · 7.9 kn · SINGAPORE | TankerMap |
| R11 | SARA SKY | 9402328 | 2군 | 2026-12-28 11:48 | 34.7240°N, 129.2206°E | 부산 남남동 해상 · 10.4 kn · SUNGAI UDANG | TankerMap |
| R12 | OTLA (NS CHAMPION) | 9299719 | 2군 | 2026-12-28 23:16 | 42.7706°N, 132.9766°E | 러시아 코즈미노 인근 · 0.1 kn · SINGAPORE | TankerMap |
| R13 | ELODIE I (AQUARIUS II) | 9346873 | 2군 | 2026-12-28 19:25 | 42.1523°N, 132.8574°E | 코즈미노 남동 · 11.1 kn · LONGKOU | TankerMap |
| R14 | ARIA | 9397559 | 2군 | 2026-12-29 03:41 | 29.9005°N, 123.2415°E | 동중국해 · 상하이 남동 · 0.4 kn · NAKHODKA | TankerMap |
| R15 | ROSITA (THEA / HULDA) | 9290309 | 2군 | 2026-12-28 06:18 | 36.6428°N, 122.6148°E | 황해 · 산둥반도 동쪽 · 0.0 kn · KOZMINO | TankerMap |

- 등급·등재 기관·등재일·국내법상 조치는 v3 데이터셋(`../busan-vts-live-analysis-20261229-v3/_work/vessels_all.json`, 2026-12-29) 그대로이며, EU 러시아 그림자선단 목록(833/2014 Art.3s)은 공개 추적 페이지(TankerMap·Shiptrail·Orteliana)에서 확인된 날짜를 병기했습니다.
- **R08 `EVER GLORY / EUGENE1HO` — 오탐 의심 · AIS IMO 오입력 (2026-12-29 교정)**: 진짜 북한 제재선박 `EVER GLORY`(구 `HYONG JE BONG`, IMO `8909915`, 3,546 GT / 5,364 DWT, 1989년 일본 신쿠루시마 건조, 평양 `Korea Marine & Industrial Trdg` 연계, 미국 재무부 OFAC SDN `2018-01-24` · `DPRK4` · UID `#23522`)가 인천항에 입항한 것이 **아닙니다**. 인천항 묘박지·평택 일대를 12개월간 75회 반복 왕복한 **대한민국 예인선**(AIS 선명 `EUGENE1HO`, MMSI `440000450`(대한민국 코드 440), 호출부호 `073141`, 예인선(Tug, AIS Type 52), 길이 30 m × 폭 10 m)이 AIS에 IMO `8909915`를 잘못 송출해, VesselFinder·Fleetwatch·Save North Korea·Shiptrail 등이 제재목록과 기계적으로 대조해 오탐한 사안입니다. Fleetwatch·Shiptrail 스스로도 '다른 선박이 이 IMO를 쓰고 있을 수 있다 — 일치는 증거가 아닌 확인 사유'라고 경고합니다. 최종 확정은 공식 선박등록(대한민국 선박원부)과 호출부호 `073141` 실물 선체 확인으로만 100% 종결됩니다. 지도 마커(회색 점선 링·`?` 코드)·상세 카드(`오탐 의심 · AIS IMO 오입력` 칩 + 팩트체크 블록)·목록(`오탐 의심` 필터·점선 점)에서 1군 빨간 경보와 구분해 표시합니다.
- 지역이 가까운 선박은 지도에서 **묶음 표식**으로 표시합니다: `남포(진남포) 인근 3척`(R02·R07·R06), `부산·대한해협 인근 3척`(R09·R11·R10). 묶음 표식을 누르면 3척 목록이 열리고 각 선박을 선택할 수 있습니다. 부산 보기에서는 `NEW KONK`가 관제1섹터 안에 개별 표시됩니다.
- `TONG TU` 보조 기록: 2026-12-23 07:02 UTC 부산항 입항(묘박지) → 12-24 00:43 UTC 출항 → 12-24 03:14 UTC 일본 시시미(Shishimi) 인근 34.6165°N, 129.1235°E(Shiptrail) → 12-29 04:33 UTC 동지커우 동남 74 km(Shipfinder/Wingo). 11월 이후 대한해협 서수도 5회 통과(Orteliana).

### 공개 좌표를 확인하지 못했거나 지도에 표시하지 않은 선박 (11척 — `data-real.js`의 `not_plotted`, 목록 탭 `좌표 미확인` 필터)

| 선명 | IMO | 사유 |
|---|---|---|
| FAN KE (EVER BRIGHT 88) | 8914934 | ShipInfo 좌표 없음. Shipnext가 27°43′47″N 121°51′14″E를 표시하나 **시점 미표기** — 날짜 미확인으로 미표시. 최근 AIS 2018-07-15 |
| ASIA BRIDGE 1 | 8916580 | 좌표 없음. vesseltracker: 2019-10-02 페르시아만 마지막, 2021 해체 표기 |
| VICTORY 2 (RYON HWA 3) | 8312227 | 마지막 AIS 2021-09-13, 해역(North China)만 공개 · Out of service |
| SAM JONG 1 | 8405311 | 최근 AIS 2017-12-24 · 공개 좌표 없음 |
| UNICA | 8514306 | 2026-11-03 16:48 UTC 덴마크 스카겐 동북 18 km(≈57.8°N, 10.8°E, Wingo 근사) — **동북아 지도 범위 밖** |
| VLADIMIR MONOMAKH | 9842176 | 2026-12-28 11:51 UTC 14.5413°N, 115.2550°E (TankerMap) — **남중국해(지도 범위 밖)** |
| PERIA (ANTARES) | 9322827 | 2026-12-28 23:18 UTC 42.7543°N, 132.9730°E — 15척 선정 외 |
| HUI HAI ATLANTIC (PROVIDER) | 9312872 | 2026-12-25 07:09 UTC 42.0376°N, 132.9193°E — 15척 선정 외 |
| EVITA | 9408530 | 2026-12-28 14:37 UTC 41.9110°N, 132.7530°E — 15척 선정 외 |
| CHONGCHON (ISSOP) | 9294123 | 2026-12-28 21:37 UTC 42.8720°N, 131.3954°E — 15척 선정 외 |
| CLIO (FREYA) | 9238052 | 2026-12-09 08:47 UTC 42.1137°N, 133.1270°E — 15척 선정 외 |

## 데이터 정직성 (실제 / 공개 집계 / 시연 구분)

| 항목 | 성격 | 근거 |
|---|---|---|
| 관제 1·2·3섹터 경계 폴리곤 | **실제 좌표** | 법제처 「선박교통관제에 관한 규정」 [별표 1] WGS-84 |
| 실제 제재선박 15척의 위치·시각 | **실제 공개 최종 보고 값** | Shiptrail·ShipInfo·Goradar·TankerMap·Wingo Marine·Fleetwatch·Shipfinder·MarineRadar·Orteliana (2026-12-29 KST 확인). **실시간 자동 갱신 아님** |
| 7대 제재체계 집계 (1군 UN 61·韓 37 / 2군 美 1,553·EU 798·英 694 / 3군 加 731·豪 360, 합 4,234) | **공개 집계 수치** | 2026.12 공개 집계(보고서 v6 표 2, 중복 포함) |
| 「제재선박 목록」 탭의 UN 1718 59척 | **실제 등재 기록** | UN 안보리 *1718 Designated Vessels List* PDF(2026-12-29) — 6척은 실제 최종 위치와 연결됨 |
| 시연용 가상 선박 9척(제재 7 + 정상 2)의 위치·제원·항적 | **시연용 가상** | v3 가상 배치 좌표 그대로. 기본 숨김(OFF), 토글 ON일 때만 표시 |
| AI 아침 브리핑 예시 | 시연용 가상 | 시연 선박 7척 기준 미리보기. 실제 발송 메일 아님 |

- 7대 제재체계 7개 목록·출처는 각 기관 공개 페이지로 연결되는 외부 링크(`<a href>`)만 있고, 페이지가 직접 불러오지 않습니다.
- 런타임에는 어떤 외부 요청도 하지 않습니다(외부 요청 차단 후 콘솔 오류 0·깨진 이미지 0·가로 오버플로 0).

## 조작 방법

- **탭**: `관제 지도` / `제재선박 목록` / `7대 제재체계·법적근거` / `AI 아침 브리핑 예시`
- **지도 보기 버튼(지도 위 왼쪽)**:
  - `동북아·한반도 (실제 최종 위치)` — 기본. 실제 15척(개별 9 + 묶음 2) + 부산항 VTS 기준점
  - `부산항 관제 1·2·3섹터` — 부산 고해상 베이스맵 + [별표 1] 경계 + 섹터 칩(1·2·3섹터 표시 전환) + 관제1섹터 안의 `NEW KONK` 실제 표식
  - `시연용 가상 배치 보기 (OFF/ON)` — 시연용 가상 선박 9척 표시 전환
- **지도**: `+` `−` `전체`(현재 보기 초기화). 실제 선박 표식을 누르면 상세 패널/바텀시트가 열림
- **목록**: 전체 83척 = 실제 최종 위치 15(오탐 의심 1 포함) + 실제 UN 1718 59 + 시연용 가상 9. 필터(전체 / 실제 최종 위치 / 오탐 의심 / 실제 UN 1718 / 1군 최우선 / 2군 우방 / 3군 확장 / 정상 / 좌표 미확인 11)와 검색(예: `TONG TU`, `9408542`, `OFAC`, `오탐`)
- **상세(실제 선박)**: 최종 보고 시각·좌표·해역·속력·목적지, 제재 등재 현황(기관·등재일·등재명), 국내 법적 근거·대응, 위치 이력·참고, 출처 원문 링크 + VesselFinder / MarineTraffic. R08은 상세 상단에 **팩트체크 블록**(목록 원문 vs 관측 AIS · 오탐 발생 이유 · 최종 확인 필요)이 표시됩니다
- UN 1718 목록의 선박 상세에는 실제 최종 위치가 확인된 경우 `실제 최종 보고 위치 상세 보기 →` 버튼이 표시됨
- `localStorage`는 쓰지 않으며 `alert/confirm/prompt` 없음.

## 검증 결과 (오프라인 조건 · Playwright)

- **R08 오탐 의심 교정(2026-12-29)**: `documents/busan-vts-live-prototype-build/test_eugene_fp.py` — 1440×900·390×844에서 콘솔 오류 0, 페이지 오류 0, 실패·외부 요청 0, 가로 오버플로 0, R08 상세 카드 필수 검증 문구 24종 전부 확인(누락 0). 스크린샷 `downloads/busan-vts-live-eugene-fix.png`. 전 너비 검사(`test_real_widths.py`)·전체 렌더 검사(`test_real_render.py`)도 재통과
- 1440×900·390×844 렌더: 콘솔 오류 0, 페이지 오류 0, 실패 요청 0, 차단된 외부 요청 0, 깨진 이미지 0
- 이미지: `eastasia-basemap.jpg`(2816×1536) · `busan-basemap.jpg`(6144×4096) · `kcg-logo.svg` 로드 정상
- 가로 오버플로: 320 / 360 / 390 / 414 / 768 / 1024 / 1280 / 1440 / 1920px의 4개 탭 모두 `scrollWidth == clientWidth`
- 모바일(320~768px) 직접 탭: 실제 선박 마커(ARIA) → 상세 시트 / 묶음 마커(남포 3척) → 목록 시트 / 부산 보기+시연 ON의 시연 마커 E → 상세 시트 모두 정상
- 데스크톱 EA 보기: 실제 개별 마커 9 + 묶음 2(총 15척), 라벨 겹침 0(라벨 박스 기준 자동 검사)

미리보기 이미지: `downloads/busan-vts-live-realpos-desktop.png`(1440×900), `downloads/busan-vts-live-realpos-mobile.png`(780×1688)

## 다시 빌드·검증하려면

빌드/검증 스크립트와 원문 자료는 `documents/busan-vts-live-prototype-build/` 에 있습니다.

```bash
cd documents/busan-vts-live-prototype-build
export LD_LIBRARY_PATH=/workspace/.local/sysroot/usr/lib/x86_64-linux-gnu:/workspace/.local/sysroot/lib/x86_64-linux-gnu
python3 build_eastasia_basemap.py   # Esri z6 타일 66장 → ../busan-vts-live-prototype/eastasia-basemap.jpg
python3 build_basemap.py            # (기존) 부산항 z13 타일 384장 → busan-basemap.jpg
python3 build_real_data.py          # 실제 최종 위치 15척 데이터 → ../busan-vts-live-prototype/data-real.js
python3 parse_un1718.py             # UN 1718 59척 → data-un1718.js
python3 test_real_render.py         # 오프라인 렌더·상호작용 검증 → reports/real_test_report.json, shots/
python3 test_real_widths.py         # 9개 너비 × 4탭 오버플로·마커/묶음 탭 → reports/real_width_report.json
python3 make_real_previews.py       # downloads/ 미리보기 2장
```

## 미니앱 반영 (메인 어시스턴트용)

```bash
mini-app update <mini-app> --file documents/busan-vts-live-prototype/index.html --seen <marker>
```

- 이 폴더의 파일 구성은 `index.html` + 상대 경로 자산뿐이라 `mini-app update`가 폴더 전체를 함께 가져갑니다(빌드 산출물 `_work`는 폴더 밖 `documents/busan-vts-live-prototype-build/`).
- 외부 링크(`<a href>`)는 미니앱에서 사용자가 확인한 뒤 열리는 방식이며, 페이지 자체는 네트워크를 쓰지 않습니다.
