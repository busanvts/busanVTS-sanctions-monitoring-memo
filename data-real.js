// 실제 제재선박 공개 최종 보고 위치 — 2026-12-29 KST 공개 페이지 확인값
// · 제재 등재 기록·법적 분류: 부산항 VTS 7대 제재체계 실시간 분석 v3 (2026-12-29, vessels_all.json)
// · 위치·시각: Shiptrail · ShipInfo · Goradar · TankerMap · Wingo Marine · Fleetwatch · Shipfinder · Maritime Optima · Orteliana
// · 실시간 자동 갱신 아님 — 공개 AIS 페이지의 '최종 보고' 값 그대로
window.VTS_REAL = {
  "as_of": "2026-12-29 13:40 KST",
  "notice": "실제 공개 최종 보고 위치 반영 (2026-12-29 기준 · 실시간 자동 갱신 아님 · AIS API 연동 대기)",
  "basemap": {
    "north": 48.92249926375824,
    "south": 21.943045533438177,
    "west": 95.625,
    "east": 157.5
  },
  "busan_pin": {
    "name": "부산항 VTS",
    "lat": 35.1,
    "lon": 129.045
  },
  "clusters": [
    {
      "id": "nampo",
      "label": "남포(진남포) 인근",
      "imos": [
        "7937317",
        "8705539",
        "7408873"
      ],
      "lat": 38.6931,
      "lon": 125.2237,
      "label_dir": "right",
      "label_top": -44
    },
    {
      "id": "busan",
      "label": "부산·대한해협 인근",
      "imos": [
        "9036387",
        "9402328",
        "9257022"
      ],
      "lat": 34.9454,
      "lon": 129.3819,
      "label_dir": "right",
      "label_top": -18
    }
  ],
  "vessels": [
    {
      "imo": "9408542",
      "name": "TONG TU",
      "aliases": [
        "LING HONG (영국·캐나다·EU 등재명)",
        "SUVRETTA",
        "NORDIC BAY"
      ],
      "mmsi": "667001512",
      "callsign": "9LU2315",
      "flag": "시에라리온 (Sierra Leone) — 등재 당시 파나마",
      "ship_type": "원유 유조선 (Crude Oil Tanker)",
      "size": "250 m × 44 m · 109,250 DWT · 2008년 건조",
      "tier": 2,
      "domestic_basis": "국내법상 직접 금지 없음 — 달러 결제·보험·세컨더리 제재 리스크 참고(관계기관 공유)",
      "basis_title": "2군 · 해외 제재 (영국·캐나다·EU) — 국내법 직접 금지 없음",
      "basis_text": "영국 UK FCDO(2026-06-16)·캐나다 SEMA(2026-06-12)·EU 833/2014 Art.3s(2026-04-24, 구 선명 LING HONG) 등재. 국내법상 입항을 직접 금지하는 규정은 없으나 달러 결제·국제 해상보험·선급과 직결되는 세컨더리 제재 리스크가 있어, 입항 전 사실관계를 확인해 관계기관(외교부·관세청·해수부·국정원)에 선제 공유 — 과잉 대응 지양.",
      "lat": 35.1566,
      "lon": 120.3881,
      "pos_label": "35°09.395′N, 120°23.284′E",
      "pos_kind": "exact",
      "last_seen_utc": "2026-12-29 04:33 UTC",
      "last_seen_kst": "2026-12-29 13:33 KST",
      "last_area": "중국 산둥반도 동지커우(董家口) 동남 74 km",
      "motion": "14.0 kn · 침로 091.1° · 목적지 KOZMINO(러시아 코즈미노)",
      "source_name": "Shipfinder",
      "source_url": "https://www.shipfinder.com/ship/detail/mmsi/667001512",
      "extra_sources": [
        {
          "name": "Wingo Marine — 29 Dec 04:33 UTC, ≈35.2°N 120.4°E",
          "url": "https://wingo-marine.com/ship/tong-tu-667001512"
        },
        {
          "name": "Shiptrail — 24 Dec 03:14 UTC · 34.6165°N 129.1235°E · Shishimi, Japan 인근",
          "url": "https://shiptrail.io/vessel/667001512-tong-tu"
        },
        {
          "name": "TankerMap — 27 Dec 22:22 UTC · 35.5772°N 119.7799°E (0.0 kn)",
          "url": "https://tankermap.com/vessel/9408542"
        }
      ],
      "history": "2026-12-23 07:02 UTC 부산항 입항(부산항 묘박지) → 12-24 00:43 UTC 출항 → 12-24 03:14 UTC 일본 시시미(Shishimi) 인근 34.6165°N, 129.1235°E 통과(Shiptrail). 12-27 22:22 UTC 동지커우 항 외 35.5772°N, 119.7799°E 정박(TankerMap) → 12-29 00:54 UTC 동지커우 출항 → 12-29 04:33 UTC 35.1566°N, 120.3881°E 항행 중. 11월 이후 대한해협 서수도 5회 통과(11-05·11-11·12-01·12-13·12-23, Orteliana).",
      "status_note": "AIS 최종 보고 — 실시간 자동 갱신 아님",
      "label_dir": "left",
      "featured": true,
      "id": "R01",
      "listings": [
        {
          "org": "영국(UK FCDO)",
          "orgKey": "uk_fcdo",
          "name": "LING HONG",
          "date": "2026-06-16",
          "tier": "2군"
        },
        {
          "org": "캐나다(SEMA)",
          "orgKey": "ca_sema",
          "name": "Ling Hong",
          "date": "2026-06-12",
          "tier": "3군"
        },
        {
          "org": "EU (러시아 그림자선단 목록)",
          "orgKey": "eu_shadow",
          "name": "Ling Hong",
          "date": "2026-04-24",
          "tier": "2군",
          "note": "Council Reg. 833/2014 Art.3s · XLII #631"
        }
      ],
      "orgs": [
        "영국(UK FCDO)",
        "캐나다(SEMA)",
        "EU (러시아 그림자선단 목록)"
      ]
    },
    {
      "imo": "7937317",
      "name": "CHONG CHON GANG",
      "aliases": [
        "TONG HUNG SAN (현 AIS 선명)"
      ],
      "mmsi": "445114000 (UN 목록 445117000 포함)",
      "callsign": "HMZF",
      "flag": "조선민주주의인민공화국 (DPRK)",
      "ship_type": "일반화물선 (General Cargo Ship)",
      "size": "155 m × 21 m · 9,147 GT · 1977년 건조",
      "tier": 1,
      "un_no": 7,
      "domestic_basis": "전면 입항금지 (5·24 조치 북한 국적 운항·입항 전면 금지 + UN 안보리 결의 이행)",
      "basis_title": "1군 · UN 1718 + 5·24 조치 (북한 기국)",
      "basis_text": "북한 기국 선박으로 5·24 조치에 따라 우리 해역 운항·입항 전면 금지. UN 안보리 1718 지정(2017-06-21, No.7 — OMM 경제자원, 결의 2270 ¶23)으로 회원국 입항금지 의무(결의 2270·2397호) 병행. 미국 OFAC SDN(2014-07-30)·호주 DFAT(2026-08-28) 등재.",
      "lat": 38.696,
      "lon": 125.3,
      "pos_label": "38.6960°N, 125.3000°E",
      "pos_kind": "exact",
      "last_seen_utc": "2024-06-20 01:46 UTC",
      "last_seen_kst": "2024-06-20 10:46 KST",
      "last_area": "북한 진남포(Chinnampo, 남포) 외항 6해리 — 정박(0 kn)",
      "motion": "0 kn · 정박",
      "source_name": "ShipInfo",
      "source_url": "https://shipinfo.net/vessels_map_imo_7937317",
      "extra_sources": [
        {
          "name": "VesselFinder — IMO 7937317 (EU·UN 1718·US OFAC 등재 표시)",
          "url": "https://www.vesselfinder.com/vessels/details/7937317"
        },
        {
          "name": "vesseltracker — Sea of Japan · Anchored · last seen 2024-06-20",
          "url": "https://www.vesseltracker.com/en/Ships/Chong-Chongang-7937317.html"
        }
      ],
      "history": "2013년 파나마 크리스토발 항에서 쿠바발 미신고 무기 적재로 나포된 이력. UN 1718 목록(No.7, 2017-06-21)은 OMM 경제자원(자산동결, 결의 2270 ¶23)으로 등재. 2024-06-20 01:46 UTC AIS 최종 보고(38.6960°N, 125.3000°E, 진남포 외항 6해리, 0 kn) 이후 공개 AIS 수신 없음. 2026-07 공개 추적 기록은 TONG HUNG SAN(MMSI 445114000) 명의 송출을 보고(Strait Up Maritime).",
      "status_note": "AIS 최종 보고(2024-06-20) — 이후 공개 AIS 미수신 · 실시간 자동 갱신 아님",
      "label_dir": "left",
      "cluster": "nampo",
      "id": "R02",
      "listings": [
        {
          "org": "UN 안보리 1718",
          "orgKey": "un_1718",
          "name": "Chong Chon Gang",
          "date": "2017-06-21",
          "tier": "1군"
        },
        {
          "org": "미국(OFAC SDN)",
          "orgKey": "us_ofac",
          "name": "CHONG CHON GANG",
          "date": "2014-07-30",
          "tier": "1군"
        },
        {
          "org": "호주(DFAT)",
          "orgKey": "au_dfat",
          "name": "TONG HUNG SAN",
          "date": "2026-08-28",
          "tier": "1군"
        }
      ],
      "orgs": [
        "UN 안보리 1718",
        "미국(OFAC SDN)",
        "호주(DFAT)"
      ]
    },
    {
      "imo": "8712362",
      "name": "CHON MYONG 1",
      "aliases": [],
      "mmsi": "445564000",
      "callsign": "HMZD2",
      "flag": "조선민주주의인민공화국 (DPRK)",
      "ship_type": "석유제품 유조선 (Oil Products Tanker)",
      "size": "82 m × 12 m · 2,750 DWT · 1987년 건조",
      "tier": 1,
      "un_no": 6,
      "domestic_basis": "전면 입항금지 (5·24 조치 북한 국적 운항·입항 전면 금지 + UN 안보리 결의 이행)",
      "basis_title": "1군 · 5개 기관 동시 등재 (UN 1718 + 대한민국 독자제재 + 美·英·濠)",
      "basis_text": "북한 기국 + UN 안보리 1718 지정(2018-03-30, No.6 — 자산동결 2321 ¶12(d)·입항금지 2371·2375 ¶6) + 대한민국 독자제재(2016-03-08) + 미국 OFAC(2018-02-23)·영국(2018-03-30)·호주(2026-08-28) 동시 등재. 5·24 조치에 따라 우리 해역 운항·입항 전면 금지.",
      "lat": 39.1596,
      "lon": 127.468,
      "pos_label": "39.1596°N, 127.4680°E",
      "pos_kind": "exact",
      "last_seen_utc": "2026-06-14 07:05 UTC",
      "last_seen_kst": "2026-06-14 16:05 KST",
      "last_area": "북한 원산(Weonsan/Wonsan)항 인근 — 0.1 kn",
      "motion": "0.1 kn",
      "source_name": "ShipInfo",
      "source_url": "https://shipinfo.net/vessels_map_imo_8712362",
      "extra_sources": [
        {
          "name": "Goradar — 2026-06-14 07:05:15 UTC · 39.15964°N, 127.46832°E",
          "url": "https://goradar.ru/vessels_map_imo_8712362"
        },
        {
          "name": "Maritime Optima — 2026-11-30 18:07 UTC · 북한 EEZ(해역만 공개, 좌표 비공개)",
          "url": "https://maritimeoptima.com/public/vessels/pages/imo:8712362/mmsi:445564000/CHON_MYONG_1.html"
        },
        {
          "name": "VesselFinder — IMO 8712362",
          "url": "https://www.vesselfinder.com/vessels/details/8712362"
        }
      ],
      "history": "공개 좌표 최종 보고는 2026-06-14 07:05 UTC 원산항 인근 39.1596°N, 127.4680°E(0.1 kn, ShipInfo/Goradar). 이후 Maritime Optima가 2026-11-30 18:07 UTC '북한 배타적경제수역(EEZ)' 해역만 공개(정확 좌표 비공개) — 지도 점은 2026-06-14 정확 좌표 기준이며 이후 이동했을 수 있음.",
      "status_note": "AIS 최종 보고(2026-06-14 07:05 UTC) — 실시간 자동 갱신 아님",
      "label_dir": "right",
      "id": "R03",
      "listings": [
        {
          "org": "UN 안보리 1718",
          "orgKey": "un_1718",
          "name": "CHON MYONG 1",
          "date": "2018-03-30",
          "tier": "1군"
        },
        {
          "org": "대한민국 독자제재(외교부)",
          "orgKey": "kr_mofa",
          "name": "Chon Myong 1",
          "date": "2016-03-08",
          "tier": "1군"
        },
        {
          "org": "미국(OFAC SDN)",
          "orgKey": "us_ofac",
          "name": "CHON MYONG 1",
          "date": "2018-02-23",
          "tier": "1군"
        },
        {
          "org": "영국(UK FCDO)",
          "orgKey": "uk_fcdo",
          "name": "Chon Myong 1",
          "date": "2018-03-30",
          "tier": "1군"
        },
        {
          "org": "호주(DFAT)",
          "orgKey": "au_dfat",
          "name": "CHON MYONG 1",
          "date": "2026-08-28",
          "tier": "1군"
        }
      ],
      "orgs": [
        "UN 안보리 1718",
        "대한민국 독자제재(외교부)",
        "미국(OFAC SDN)",
        "영국(UK FCDO)",
        "호주(DFAT)"
      ]
    },
    {
      "imo": "7303803",
      "name": "AN SAN 1",
      "aliases": [
        "UN PHA 3 (현 AIS 선명)",
        "ANSAN1"
      ],
      "mmsi": "445018000",
      "callsign": "HMYD7",
      "flag": "조선민주주의인민공화국 (DPRK)",
      "ship_type": "케미컬탱커 (Chemical Carrier)",
      "size": "3,003 DWT · 1,757 GT · 1973년 건조",
      "tier": 1,
      "un_no": 1,
      "domestic_basis": "전면 입항금지 (5·24 조치 북한 국적 운항·입항 전면 금지 + UN 안보리 결의 이행)",
      "basis_title": "1군 · UN 1718 (자산동결·입항금지) + 5·24 조치",
      "basis_text": "북한 기국 + UN 안보리 1718 지정(2018-03-30, No.1 — 자산동결 2321 ¶12(d), 입항금지 2371·2375 ¶6) + 미국 OFAC(2018-02-23)·영국(2018-03-30)·호주(2026-08-28) 등재. 5·24 조치에 따라 우리 해역 운항·입항 전면 금지.",
      "lat": 38.1644,
      "lon": 123.8443,
      "pos_label": "38.1644°N, 123.8443°E",
      "pos_kind": "exact",
      "last_seen_utc": "2026-12-19 02:06 UTC",
      "last_seen_kst": "2026-12-19 11:06 KST",
      "last_area": "황해 — 북한 룡기포(Yonggipo) 서방 43해리(중국 랴오닝 연안 인근) — 7.0 kn",
      "motion": "7.0 kn",
      "source_name": "ShipInfo",
      "source_url": "https://shipinfo.net/vessels_map_imo_7303803",
      "extra_sources": [
        {
          "name": "Goradar — 2026-12-19 02:06:47 UTC · 38.16443°N, 123.84428°E",
          "url": "https://goradar.ru/vessels_map_imo_7303803"
        },
        {
          "name": "Wingo Marine (UN PHA 3) — 18 Dec 21:26 UTC · ≈37.9°N 123.3°E",
          "url": "https://wingo-marine.com/ship/un-pha-3-445018000"
        },
        {
          "name": "MarineRadar — 25 Nov 2026 05:10 UTC · 33.7049°N, 129.0791°E (대한해협 남동쪽)",
          "url": "https://www.marineradar.com/vessel/mmsi-445018000/an-san-1"
        }
      ],
      "history": "2026-11-25 05:10 UTC 대한해협 남동쪽/동중국해 33.7049°N, 129.0791°E에서 항행(MarineRadar) → 2026-12-19 02:06 UTC 황해 38.1644°N, 123.8443°E(룡기포 서방 43해리, 7.0 kn). Save North Korea(GFW) 기준 2026-09~12월 중국 원저우·상하이·닝보·구치도 입항 7회 관측.",
      "status_note": "AIS 최종 보고(2026-12-19 02:06 UTC) — 실시간 자동 갱신 아님",
      "label_dir": "left",
      "id": "R04",
      "listings": [
        {
          "org": "UN 안보리 1718",
          "orgKey": "un_1718",
          "name": "AN SAN 1",
          "date": "2018-03-30",
          "tier": "1군"
        },
        {
          "org": "미국(OFAC SDN)",
          "orgKey": "us_ofac",
          "name": "AN SAN 1",
          "date": "2018-02-23",
          "tier": "1군"
        },
        {
          "org": "영국(UK FCDO)",
          "orgKey": "uk_fcdo",
          "name": "An San 1",
          "date": "2018-03-30",
          "tier": "1군"
        },
        {
          "org": "호주(DFAT)",
          "orgKey": "au_dfat",
          "name": "AN SAN 1",
          "date": "2026-08-28",
          "tier": "1군"
        }
      ],
      "orgs": [
        "UN 안보리 1718",
        "미국(OFAC SDN)",
        "영국(UK FCDO)",
        "호주(DFAT)"
      ]
    },
    {
      "imo": "8106496",
      "name": "SAM MA 2",
      "aliases": [
        "SAMMA2 (AIS)"
      ],
      "mmsi": "445220000",
      "callsign": "HMYO5",
      "flag": "조선민주주의인민공화국 (DPRK)",
      "ship_type": "석유제품 유조선 (Oil Products Tanker)",
      "size": "70 m × 11 m · 1,731 DWT · 1981년 건조",
      "tier": 1,
      "un_no": 47,
      "domestic_basis": "전면 입항금지 (5·24 조치 북한 국적 운항·입항 전면 금지 + UN 안보리 결의 이행)",
      "basis_title": "1군 · UN 1718 (자산동결·입항금지) + 5·24 조치",
      "basis_text": "북한 기국 + UN 안보리 1718 지정(2018-03-30, No.47 — 자산동결 2321 ¶12(d), 입항금지 2371·2375 ¶6) + 미국 OFAC(2018-02-23)·영국(2018-03-30)·호주(2026-08-28) 등재. 5·24 조치에 따라 우리 해역 운항·입항 전면 금지.",
      "lat": 26.8325,
      "lon": 120.419,
      "pos_label": "26.8325°N, 120.4190°E",
      "pos_kind": "exact",
      "last_seen_utc": "2026-12-14 03:09 UTC",
      "last_seen_kst": "2026-12-14 12:09 KST",
      "last_area": "중국 푸젠성 산사(三沙, 샤푸) 연안 12해리 — 5.2 kn",
      "motion": "5.2 kn",
      "source_name": "ShipInfo",
      "source_url": "https://shipinfo.net/vessels_map_imo_8106496",
      "extra_sources": [
        {
          "name": "Goradar — 2026-12-14 03:09:13 UTC · 26.83250°N, 120.41854°E",
          "url": "https://goradar.ru/vessels_map_imo_8106496"
        },
        {
          "name": "Shipnext — 2026-11-28경 034°34′N 122°53′E (황해 동부)",
          "url": "https://shipnext.com/vessel/8106496-sam-ma-2"
        }
      ],
      "history": "2026-11-28경 034°34′N 122°53′E(황해 동부, Shipnext) → 2026-12-14 03:09 UTC 푸젠 산사 연안 26.8325°N, 120.4190°E(5.2 kn, ShipInfo/Goradar). Save North Korea(GFW) 최근 AIS 신호 2026-12-14 'SAMMA2 · North Korea'.",
      "status_note": "AIS 최종 보고(2026-12-14 03:09 UTC) — 실시간 자동 갱신 아님",
      "label_dir": "bottom",
      "label_dx": 20,
      "id": "R05",
      "listings": [
        {
          "org": "UN 안보리 1718",
          "orgKey": "un_1718",
          "name": "SAM MA 2",
          "date": "2018-03-30",
          "tier": "1군"
        },
        {
          "org": "미국(OFAC SDN)",
          "orgKey": "us_ofac",
          "name": "SAM MA 2",
          "date": "2018-02-23",
          "tier": "1군"
        },
        {
          "org": "영국(UK FCDO)",
          "orgKey": "uk_fcdo",
          "name": "Sam Ma 2",
          "date": "2018-03-30",
          "tier": "1군"
        },
        {
          "org": "호주(DFAT)",
          "orgKey": "au_dfat",
          "name": "SAM MA 2",
          "date": "2026-08-28",
          "tier": "1군"
        }
      ],
      "orgs": [
        "UN 안보리 1718",
        "미국(OFAC SDN)",
        "영국(UK FCDO)",
        "호주(DFAT)"
      ]
    },
    {
      "imo": "7408873",
      "name": "SAM JONG 2",
      "aliases": [
        "YU JONG 3 (AIS 선명)",
        "SAMJONG2"
      ],
      "mmsi": "445078000",
      "callsign": "HMBE",
      "flag": "조선민주주의인민공화국 (DPRK)",
      "ship_type": "화학/석유제품 유조선 (Chemical/Oil Products Tanker)",
      "size": "81 m × 13 m · 2,507 DWT · 1975년 건조",
      "tier": 1,
      "un_no": 46,
      "domestic_basis": "전면 입항금지 (5·24 조치 북한 국적 운항·입항 전면 금지 + UN 안보리 결의 이행)",
      "basis_title": "1군 · UN 1718 (자산동결·입항금지) + 5·24 조치",
      "basis_text": "북한 기국 + UN 안보리 1718 지정(2018-03-30, No.46 — 자산동결 2321 ¶12(d), 입항금지 2371·2375 ¶6) + 미국 OFAC(2018-02-23)·영국(2018-03-30)·호주(2026-08-28) 등재. 5·24 조치에 따라 우리 해역 운항·입항 전면 금지.",
      "lat": 38.7003,
      "lon": 125.0696,
      "pos_label": "38.7003°N, 125.0696°E",
      "pos_kind": "exact",
      "last_seen_utc": "2026-12-02 16:40 UTC",
      "last_seen_kst": "2026-12-03 01:40 KST",
      "last_area": "북한 남포(진남포) 외항 반장(Panjang) 인근 12해리 — 0.1 kn · 목적지 NAMPHO",
      "motion": "0.1 kn · 침로 85° · 목적지 NAMPHO",
      "source_name": "ShipInfo",
      "source_url": "https://shipinfo.net/vessels_map_imo_7408873",
      "extra_sources": [
        {
          "name": "Shipfinder — 38°42.022′N 125°04.175′E · 2026-12-03 00:28 (UTC+8 기준 2026-12-02 16:28 UTC)",
          "url": "https://www.shipfinder.com/ship/detail/mmsi/445078000"
        },
        {
          "name": "Rynda — 38°42.0′N 125°4.2′E · 2026-12-02 16:40 UTC",
          "url": "https://rynda.io/vessels/7408873-sam-jong-2"
        }
      ],
      "history": "2026-12-02 16:40 UTC 남포 외항 반장 인근 38.7003°N, 125.0696°E(0.1 kn, 목적지 NAMPHO, ShipInfo). Save North Korea(GFW) 최근 AIS 신호 2026-12-02 'YU JONG 3 · North Korea'.",
      "status_note": "AIS 최종 보고(2026-12-02 16:40 UTC) — 실시간 자동 갱신 아님",
      "label_dir": "bottom",
      "cluster": "nampo",
      "id": "R06",
      "listings": [
        {
          "org": "UN 안보리 1718",
          "orgKey": "un_1718",
          "name": "SAM JONG 2",
          "date": "2018-03-30",
          "tier": "1군"
        },
        {
          "org": "미국(OFAC SDN)",
          "orgKey": "us_ofac",
          "name": "SAM JONG 2",
          "date": "2018-02-23",
          "tier": "1군"
        },
        {
          "org": "영국(UK FCDO)",
          "orgKey": "uk_fcdo",
          "name": "Sam Jong 2",
          "date": "2018-03-30",
          "tier": "1군"
        },
        {
          "org": "호주(DFAT)",
          "orgKey": "au_dfat",
          "name": "SAM JONG 2",
          "date": "2026-08-28",
          "tier": "1군"
        }
      ],
      "orgs": [
        "UN 안보리 1718",
        "미국(OFAC SDN)",
        "영국(UK FCDO)",
        "호주(DFAT)"
      ]
    },
    {
      "imo": "8705539",
      "name": "KUM UN SAN 3",
      "aliases": [
        "PU RYONG (현 AIS 선명)",
        "KUMUNSAN3"
      ],
      "mmsi": "445537000",
      "callsign": "HMHP",
      "flag": "조선민주주의인민공화국 (DPRK)",
      "ship_type": "석유제품 유조선 (Oil Products Tanker)",
      "size": "84 m × 13 m · 2,889 DWT · 1987년 건조",
      "tier": 1,
      "un_no": 25,
      "domestic_basis": "전면 입항금지 (5·24 조치 북한 국적 운항·입항 전면 금지 + UN 안보리 결의 이행)",
      "basis_title": "1군 · UN 1718 (선적 말소·입항금지) + 5·24 조치",
      "basis_text": "북한 기국 + UN 안보리 1718 지정(2018-10-16, No.25 — 선적 말소 2321 ¶12(a), 입항금지 2371·2375 ¶6) + 미국 OFAC(2017-11-21)·영국(2018-03-30)·호주(2026-08-28) 등재. 5·24 조치에 따라 우리 해역 운항·입항 전면 금지.",
      "lat": 38.6829,
      "lon": 125.3014,
      "pos_label": "38.6829°N, 125.3014°E",
      "pos_kind": "exact",
      "last_seen_utc": "2025-06-09 08:47 UTC",
      "last_seen_kst": "2025-06-09 17:47 KST",
      "last_area": "북한 진남포(남포) 외항 6해리 — 정박(0 kn)",
      "motion": "0 kn",
      "source_name": "ShipInfo",
      "source_url": "https://shipinfo.net/vessels_map_imo_8705539",
      "extra_sources": [
        {
          "name": "VesselFinder — IMO 8705539",
          "url": "https://www.vesselfinder.com/vessels/details/8705539"
        }
      ],
      "history": "2025-06-09 08:47 UTC 진남포 외항 6해리 38.6829°N, 125.3014°E(0 kn, ShipInfo) 이후 공개 AIS 수신 없음. Save North Korea(GFW) 최근 AIS 신호 2025-06-09 'KUMUNSAN3 · North Korea'. 현재 AIS 선명 PU RYONG.",
      "status_note": "AIS 최종 보고(2025-06-09 08:47 UTC) — 이후 공개 AIS 미수신 · 실시간 자동 갱신 아님",
      "label_dir": "right",
      "cluster": "nampo",
      "id": "R07",
      "listings": [
        {
          "org": "UN 안보리 1718",
          "orgKey": "un_1718",
          "name": "KUM UN SAN 3",
          "date": "2018-10-16",
          "tier": "1군"
        },
        {
          "org": "미국(OFAC SDN)",
          "orgKey": "us_ofac",
          "name": "KUM UN SAN 3",
          "date": "2017-11-21",
          "tier": "1군"
        },
        {
          "org": "영국(UK FCDO)",
          "orgKey": "uk_fcdo",
          "name": "Kum Un San 3",
          "date": "2018-03-30",
          "tier": "1군"
        },
        {
          "org": "호주(DFAT)",
          "orgKey": "au_dfat",
          "name": "KUM UN SAN 3",
          "date": "2026-08-28",
          "tier": "1군"
        }
      ],
      "orgs": [
        "UN 안보리 1718",
        "미국(OFAC SDN)",
        "영국(UK FCDO)",
        "호주(DFAT)"
      ]
    },
    {
      "imo": "8909915",
      "name": "EVER GLORY",
      "aliases": [
        "EUGENE1HO (AIS 송출 선명 · 30 m 예인선)"
      ],
      "mmsi": "AIS 송출 440000450 (대한민국 코드) · 등재 선박 445589000",
      "callsign": "AIS 송출 073141 · 등재 선박 HMZF8",
      "flag": "등재: 조선민주주의인민공화국 (DPRK) — AIS 송출: 대한민국 (MMSI 440000450)",
      "ship_type": "등재: 일반화물선 (General Cargo Ship) — AIS 송출: 예인선 (Tug, AIS Type 52)",
      "size": "등재: 3,546 GT · 5,364 DWT · 104.5 m × 18 m · 1989년 일본 신쿠루시마 건조 — AIS 송출: 30 m × 10 m",
      "tier": 1,
      "fp": {
        "badge": "오탐 의심 · AIS IMO 오입력",
        "short": "오탐 의심(IMO 오입력)",
        "headline": "진짜 북한 제재선박 EVER GLORY(IMO 8909915)가 인천항에 입항한 것이 아닙니다",
        "lead": "인천항 묘박지·평택 일대를 오가는 대한민국 예인선 EUGENE1HO(30 m × 10 m · MMSI 440000450 · 호출부호 073141)가 AIS에 IMO 8909915를 잘못 송출해, 해외 추적 사이트들이 제재목록과 기계적으로 대조해 '북한 EVER GLORY'로 오탐한 사안입니다.",
        "listed_title": "목록 원문 — 실제 제재 대상 선박 EVER GLORY",
        "listed": [
          "선명 EVER GLORY (구 HYONG JE BONG) · IMO 8909915 · 북한 기국 일반화물선",
          "3,546 GT / 5,364 DWT · 104.5 m × 18 m · 1989년 일본 신쿠루시마 건조",
          "평양 소재 Korea Marine & Industrial Trdg 연계 (Linked To)",
          "미국 재무부 OFAC SDN 지정 2018-01-24 · 프로그램 DPRK4 · UID #23522"
        ],
        "observed_title": "관측된 AIS 송출 — 인천항·평택",
        "observed": [
          "선명 EUGENE1HO · MMSI 440000450 (대한민국 국가코드 440) · 호출부호 073141",
          "예인선(Tug, AIS Type 52) · 길이 30 m × 폭 10 m — 목록 선박(104.5 m × 18 m 화물선)과 규모가 전혀 다름",
          "인천항 묘박지·평택 일대를 약 12개월간 75회 반복 왕복 (Save North Korea·GFW 2025-12-23~2026-12-22)",
          "최종 보고 2026-12-28 23:44 UTC · 37.4534°N, 126.6112°E · 0 kn (Fleetwatch·Shiptrail)"
        ],
        "why_title": "왜 해외 추적 사이트가 모두 걸렸나",
        "why": "VesselFinder·Fleetwatch·Save North Korea·Shiptrail 등은 AIS가 송출한 IMO 8909915가 제재목록과 일치하는지만 기계적으로 대조합니다. 그래서 AIS에 IMO를 잘못 입력한 경우(AIS IMO 오입력)나 다른 선박이 같은 IMO를 송출하는 경우 그대로 '북한 제재선박 입항'으로 표시됩니다. Fleetwatch는 '다른 선명은 개명일 수도, 다른 선박이 이 IMO를 쓰고 있을 수도 있다 — 일치는 증거가 아니라 등록부·선체 확인 사유'라고, Shiptrail은 'IMO 번호 8909915만으로 일치시킨 참고 정보이며 준수 판정이 아니다'라고 스스로 경고합니다. Save North Korea도 'IMO 번호조차 거짓이거나 잘못 입력될 수 있고, 일치는 단서이지 증거가 아니다'라고 밝힙니다.",
        "final_check_title": "최종 확인 필요",
        "final_check": "공식 선박등록(대한민국 선박원부)과 호출부호 073141 실물 선체 확인으로만 100% 종결됩니다. 그 전까지는 '오탐 의심 · AIS IMO 오입력'으로 분류하며, 북한 EVER GLORY호의 인천 입항으로 보고하지 않습니다."
      },
      "domestic_basis": "목록상 1군(미국 OFAC SDN DPRK4) · 북한 기국 선박으로 5·24 조치 대상 — 단, 현재 AIS 실선은 오탐 의심으로 실물 확인 전에는 제재선박으로 단정하지 않음",
      "basis_title": "목록 원문: 1군 · 미국 OFAC SDN(DPRK4) — 실선은 오탐 의심 · AIS IMO 오입력",
      "basis_text": "미국 재무부 OFAC SDN에 2018-01-24 등재(DPRK4, UID #23522, 평양 Korea Marine & Industrial Trdg 연계)된 북한 기국 일반화물선 EVER GLORY(구 HYONG JE BONG, IMO 8909915)입니다. 다만 인천항 묘박지·평택 일대에서 관측된 AIS 선박은 MMSI 440000450(대한민국 코드)·호출부호 073141·예인선(Tug, AIS Type 52)·30 m × 10 m로, 목록 선박(104.5 m × 18 m 화물선)과 선종·크기·기국이 모두 다릅니다. AIS IMO 8909915 오입력에 따른 오탐으로 판단되며, 공식 선박등록·호출부호 073141 실물 선체 확인 전에는 북한 EVER GLORY호의 인천 입항으로 보고하지 않습니다.",
      "lat": 37.4534,
      "lon": 126.6112,
      "pos_label": "37.4534°N, 126.6112°E",
      "pos_kind": "exact",
      "last_seen_utc": "2026-12-28 23:44 UTC",
      "last_seen_kst": "2026-12-29 08:44 KST",
      "last_area": "인천항(KRINC) 묘박지 인근 — 0 kn",
      "motion": "0 kn · AIS 선명 EUGENE1HO · 인천 출항 후 평택 방면(추정)",
      "source_name": "Fleetwatch (Sanctir)",
      "source_url": "https://fleetwatch.sanctir.com/traffic?imo=8909915",
      "extra_sources": [
        {
          "name": "미국 재무부 OFAC SDN #23522 원문 — EVER GLORY · DPRK4",
          "url": "https://sanctionssearch.ofac.treas.gov/Details.aspx?id=23522"
        },
        {
          "name": "Shiptrail — 'IMO 8909915만으로 일치 · 준수 판정 아님' · 30 m × 10 m · 호출부호 073141",
          "url": "https://shiptrail.io/vessel/440000450-eugene1ho"
        },
        {
          "name": "Save North Korea(GFW) — 최근 12개월 인천 묘박지 75회 · 송신명 EUGENE1HO(대한민국)",
          "url": "https://savenorthkorea.org/sanctions/ships"
        },
        {
          "name": "VesselFinder — EUGENE1HO · AIS Type Tug · Length/Beam 30/10 m · MMSI 440000450",
          "url": "https://www.vesselfinder.com/vessels/details/8909915"
        },
        {
          "name": "Maritime Optima — 호출부호 073141 · 30 m × 10 m · 인천→평택",
          "url": "https://maritimeoptima.com/public/vessels/pages/imo:8909915/mmsi:440000450/EUGENE1HO.html"
        },
        {
          "name": "ShipInfo — 2026-12-27 21:12 UTC · 37.4401°N 126.6072°E · 8.6 kn",
          "url": "https://shipinfo.net/vessels_map_imo_8909915"
        }
      ],
      "history": "2026-12-28 21:29 UTC 인천 출항(추정) → 23:44 UTC 37.4534°N, 126.6112°E, 0 kn(Fleetwatch·Shiptrail / Maritime Optima 목적지 평택). 2026-12-27 21:12 UTC 37.4401°N, 126.6072°E, 8.6 kn(ShipInfo). Save North Korea(GFW): EUGENE1HO 명의로 2025-12-23~2026-12-22 인천 묘박지 75회 관측 — 같은 묘박지를 12개월간 75회 반복 왕복한 대한민국 연안 예인선 항적.",
      "status_note": "AIS 최종 보고(2026-12-28 23:44 UTC) — 오탐 의심 · 실시간 자동 갱신 아님",
      "label_dir": "right",
      "label_top": 0,
      "id": "R08",
      "listings": [
        {
          "org": "미국(OFAC SDN)",
          "orgKey": "us_ofac",
          "name": "EVER GLORY",
          "date": "2018-01-24",
          "tier": "1군"
        }
      ],
      "orgs": [
        "미국(OFAC SDN)"
      ]
    },
    {
      "imo": "9036387",
      "name": "NEW KONK",
      "aliases": [
        "Woo Bong",
        "Woo Geun",
        "Global Eos"
      ],
      "mmsi": "667001385",
      "callsign": "9LU2899",
      "flag": "시에라리온 (Sierra Leone, AIS 기준) — 등재 당시 기국 미기재",
      "ship_type": "석유제품 유조선 (Oil Products Tanker)",
      "size": "113 m × 19 m · 4,702 GT · 1991년 건조",
      "tier": 1,
      "domestic_basis": "사전 출입 허가 대상 (선박입출항법 제4조제3항·시행령 제3조제3호, 국가보안기관 사전 협의)",
      "basis_title": "1군 · 대한민국 독자제재 + EU — 사전 출입 허가 대상",
      "basis_text": "대한민국 독자제재(외교부, 2024-01-17) 및 EU 대북 제재 목록(2022-12-12) 등재. 「선박입출항법」 제4조제3항·시행령 제3조제3호에 따라 관리청 사전 출입 허가 및 국가보안기관 사전 협의 대상(정책상 12·2 조치 원칙 불허). 2026-03-28 11:48 UTC 최종 보고 위치 35.1124°N, 129.2420°E는 부산항 VTS 관제1섹터 내부.",
      "lat": 35.1124,
      "lon": 129.242,
      "pos_label": "35.1124°N, 129.2420°E",
      "pos_kind": "exact",
      "last_seen_utc": "2026-03-28 11:48 UTC",
      "last_seen_kst": "2026-03-28 20:48 KST",
      "last_area": "부산 남방 5해리 (부산항 VTS 관제1섹터 내부) — 6.6 kn · 침로 219°",
      "motion": "6.6 kn · 침로 219°",
      "source_name": "ShipInfo",
      "source_url": "https://shipinfo.net/vessels_map_imo_9036387",
      "extra_sources": [
        {
          "name": "vesseltracker — 마지막 관측 2025-06-11 타이완 해역",
          "url": "https://www.vesseltracker.com/en/Ships/New-Konk-9036387.html"
        },
        {
          "name": "The Conversation — 2025-06 사우스차이나해 AIS 위치는 스푸핑 의심 (2026-09-04)",
          "url": "https://stories.theconversation.com/tracking-north-korean-dark-ship/"
        }
      ],
      "history": "2026-03-28 11:48 UTC 부산 남방 5해리 35.1124°N, 129.2420°E(6.6 kn, 침로 219°, ShipInfo) — 부산항 관제1섹터 내부. 이전 2025-06-11 타이완 해역 마지막 관측(vesseltracker). 2019~2020년 다른 선박의 MMSI를 도용한 이력(UN 전문가 패널; The Conversation 2026-09-04).",
      "status_note": "AIS 최종 보고(2026-03-28 11:48 UTC) — 실시간 자동 갱신 아님",
      "label_dir": "bottom",
      "featured_busan": true,
      "id": "R09",
      "listings": [
        {
          "org": "대한민국 독자제재(외교부)",
          "orgKey": "kr_mofa",
          "name": "NEW KONK",
          "date": "2024-01-17",
          "tier": "1군"
        },
        {
          "org": "EU FSF",
          "orgKey": "eu_fsf",
          "name": "New Konk",
          "date": "2022-12-12",
          "tier": "1군"
        }
      ],
      "orgs": [
        "대한민국 독자제재(외교부)",
        "EU FSF"
      ]
    },
    {
      "imo": "9257022",
      "name": "LACONIA",
      "aliases": [
        "PIROP (현 AIS 선명)",
        "STARLIT (호주 DFAT 등재명)"
      ],
      "mmsi": "273128820",
      "callsign": "3CAN7",
      "flag": "러시아 (AIS 기준) — 등재 당시 가봉",
      "ship_type": "원유 유조선 (Crude Oil Tanker)",
      "size": "239 m × 42 m · 105,745 DWT · 2003년 건조",
      "tier": 2,
      "domestic_basis": "국내법상 직접 금지 없음 — 달러 결제·보험·세컨더리 제재 리스크 참고(관계기관 공유)",
      "basis_title": "2군 · 해외 제재 (영국·캐나다·호주·EU) — 국내법 직접 금지 없음",
      "basis_text": "영국 UK FCDO(2024-12-17)·캐나다 SEMA(2025-02-21)·호주 DFAT(2025-06-18, STARLIT)·EU 833/2014 Art.3s(2025-05-21, #178) 등재. 국내법상 입항을 직접 금지하는 규정은 없으나 세컨더리 제재 리스크가 있어 입항 전 사실관계를 확인해 관계기관에 선제 공유.",
      "lat": 34.9998,
      "lon": 129.6833,
      "pos_label": "34.9998°N, 129.6833°E",
      "pos_kind": "exact",
      "last_seen_utc": "2026-12-28 21:01 UTC",
      "last_seen_kst": "2026-12-29 06:01 KST",
      "last_area": "대한해협 — 부산 남동쪽 해상 — 7.9 kn · 목적지 SINGAPORE",
      "motion": "7.9 kn · 목적지 SINGAPORE",
      "source_name": "TankerMap",
      "source_url": "https://tankermap.com/vessel/9257022",
      "extra_sources": [
        {
          "name": "Orteliana — 2026-12-28 대한해협 서수도 통과 (EU·UK)",
          "url": "https://orteliana.com/sanctioned-tankers/9257022/"
        }
      ],
      "history": "Orteliana: 2026-12-28 대한해협 서수도(서쪽 수로) 통과. TankerMap: 2026-12-28 21:01 UTC 34.9998°N, 129.6833°E, 7.9 kn, 목적지 SINGAPORE.",
      "status_note": "AIS 최종 보고(2026-12-28 21:01 UTC) — 실시간 자동 갱신 아님",
      "label_dir": "right",
      "cluster": "busan",
      "id": "R10",
      "listings": [
        {
          "org": "영국(UK FCDO)",
          "orgKey": "uk_fcdo",
          "name": "LACONIA",
          "date": "2024-12-17",
          "tier": "2군"
        },
        {
          "org": "캐나다(SEMA)",
          "orgKey": "ca_sema",
          "name": "Laconia",
          "date": "2025-02-21",
          "tier": "3군"
        },
        {
          "org": "호주(DFAT)",
          "orgKey": "au_dfat",
          "name": "STARLIT",
          "date": "2025-06-18",
          "tier": "3군"
        },
        {
          "org": "EU (러시아 그림자선단 목록)",
          "orgKey": "eu_shadow",
          "name": "PIROP",
          "date": "2025-05-21",
          "tier": "2군",
          "note": "Council Reg. 833/2014 Art.3s · XLII #178"
        }
      ],
      "orgs": [
        "영국(UK FCDO)",
        "캐나다(SEMA)",
        "호주(DFAT)",
        "EU (러시아 그림자선단 목록)"
      ]
    },
    {
      "imo": "9402328",
      "name": "SARA SKY",
      "aliases": [
        "IMO 9402328 (영국 등재명)"
      ],
      "mmsi": "667002520",
      "callsign": "9LS2223",
      "flag": "시에라리온 (Sierra Leone)",
      "ship_type": "원유 유조선 (Crude Oil Tanker)",
      "size": "244 m × 42 m · 115,191 DWT · 2010년 건조",
      "tier": 2,
      "domestic_basis": "국내법상 직접 금지 없음 — 달러 결제·보험·세컨더리 제재 리스크 참고(관계기관 공유)",
      "basis_title": "2군 · 해외 제재 (영국·EU) — 국내법 직접 금지 없음",
      "basis_text": "영국 UK FCDO(2026-11-12, 등재명 'IMO 9402328', 별칭 SARA SKY)·EU 833/2014 Art.3s(2026-12-18, #730) 등재. 국내법상 입항을 직접 금지하는 규정은 없으나 세컨더리 제재 리스크가 있어 입항 전 사실관계를 확인해 관계기관에 선제 공유.",
      "lat": 34.724,
      "lon": 129.2206,
      "pos_label": "34.7240°N, 129.2206°E",
      "pos_kind": "exact",
      "last_seen_utc": "2026-12-28 11:48 UTC",
      "last_seen_kst": "2026-12-28 20:48 KST",
      "last_area": "부산 남남동쪽 해상 (한국해협) — 10.4 kn · 목적지 SUNGAI UDANG",
      "motion": "10.4 kn · 목적지 SUNGAI UDANG",
      "source_name": "TankerMap",
      "source_url": "https://tankermap.com/vessel/9402328",
      "extra_sources": [
        {
          "name": "Orteliana — 2026-12-19 대한해협 서수도 통과 (EU·UK)",
          "url": "https://orteliana.com/sanctioned-tankers/9402328/"
        }
      ],
      "history": "TankerMap: 2026-12-25 04:00 UTC 코즈미노 출항 → 2026-12-28 11:48 UTC 부산 남남동 해상 34.7240°N, 129.2206°E(10.4 kn, 목적지 SUNGAI UDANG). Orteliana: 2026-12-19 대한해협 서수도 통과.",
      "status_note": "AIS 최종 보고(2026-12-28 11:48 UTC) — 실시간 자동 갱신 아님",
      "label_dir": "left",
      "cluster": "busan",
      "id": "R11",
      "listings": [
        {
          "org": "영국(UK FCDO)",
          "orgKey": "uk_fcdo",
          "name": "IMO 9402328",
          "date": "2026-11-12",
          "tier": "2군"
        },
        {
          "org": "EU (러시아 그림자선단 목록)",
          "orgKey": "eu_shadow",
          "name": "SARA SKY",
          "date": "2026-12-18",
          "tier": "2군",
          "note": "Council Reg. 833/2014 Art.3s · XLII #730"
        }
      ],
      "orgs": [
        "영국(UK FCDO)",
        "EU (러시아 그림자선단 목록)"
      ]
    },
    {
      "imo": "9299719",
      "name": "OTLA",
      "aliases": [
        "NS CHAMPION (미국 OFAC 등재명)"
      ],
      "mmsi": "679881009",
      "callsign": "—",
      "flag": "짐바브웨 (AIS 기준) — 등재 당시 코모로/라이베리아",
      "ship_type": "원유 유조선 (Crude Oil Tanker)",
      "size": "244 m × 42 m · 110,043 DWT · 2005년 건조",
      "tier": 2,
      "domestic_basis": "국내법상 직접 금지 없음 — 달러 결제·보험·세컨더리 제재 리스크 참고(관계기관 공유)",
      "basis_title": "2군 · 해외 제재 (미국 OFAC·영국·캐나다·EU) — 국내법 직접 금지 없음",
      "basis_text": "미국 OFAC SDN(2023-12-01, NS CHAMPION)·영국 UK FCDO(2025-05-20, OTLA)·캐나다 SEMA(2025-11-06)·EU 833/2014 Art.3s(2025-02-25, #108) 등재. 국내법상 입항을 직접 금지하는 규정은 없으나 세컨더리 제재 리스크가 있어 입항 전 사실관계를 확인해 관계기관에 선제 공유.",
      "lat": 42.7706,
      "lon": 132.9766,
      "pos_label": "42.7706°N, 132.9766°E",
      "pos_kind": "exact",
      "last_seen_utc": "2026-12-28 23:16 UTC",
      "last_seen_kst": "2026-12-29 08:16 KST",
      "last_area": "러시아 코즈미노(Nakhodka Bay) 인근 — 0.1 kn · 목적지 SINGAPORE",
      "motion": "0.1 kn · 목적지 SINGAPORE",
      "source_name": "TankerMap",
      "source_url": "https://tankermap.com/vessel/9299719",
      "extra_sources": [
        {
          "name": "Orteliana — 2026-12-24 대한해협 서수도 통과 (EU·UK·US)",
          "url": "https://orteliana.com/sanctioned-tankers/9299719/"
        }
      ],
      "history": "Orteliana: 2026-12-24 대한해협 서수도 통과. TankerMap: 2026-12-28 23:16 UTC 코즈미노 인근 42.7706°N, 132.9766°E, 0.1 kn, 목적지 SINGAPORE.",
      "status_note": "AIS 최종 보고(2026-12-28 23:16 UTC) — 실시간 자동 갱신 아님",
      "label_dir": "left",
      "id": "R12",
      "listings": [
        {
          "org": "미국(OFAC SDN)",
          "orgKey": "us_ofac",
          "name": "NS CHAMPION",
          "date": "2023-12-01",
          "tier": "2군"
        },
        {
          "org": "영국(UK FCDO)",
          "orgKey": "uk_fcdo",
          "name": "OTLA",
          "date": "2025-05-20",
          "tier": "2군"
        },
        {
          "org": "캐나다(SEMA)",
          "orgKey": "ca_sema",
          "name": "Otla",
          "date": "2025-11-06",
          "tier": "3군"
        },
        {
          "org": "EU (러시아 그림자선단 목록)",
          "orgKey": "eu_shadow",
          "name": "OTLA",
          "date": "2025-02-25",
          "tier": "2군",
          "note": "Council Reg. 833/2014 Art.3s · XLII #108"
        }
      ],
      "orgs": [
        "미국(OFAC SDN)",
        "영국(UK FCDO)",
        "캐나다(SEMA)",
        "EU (러시아 그림자선단 목록)"
      ]
    },
    {
      "imo": "9346873",
      "name": "ELODIE I",
      "aliases": [
        "AQUARIUS II (영국·캐나다 등재명)"
      ],
      "mmsi": "613541500",
      "callsign": "TJM41D",
      "flag": "카메룬 (AIS 기준) — 등재 당시 파나마",
      "ship_type": "원유 유조선 (Crude Oil Tanker)",
      "size": "245 m × 42 m · 110,295 DWT · 2008년 건조",
      "tier": 2,
      "domestic_basis": "국내법상 직접 금지 없음 — 달러 결제·보험·세컨더리 제재 리스크 참고(관계기관 공유)",
      "basis_title": "2군 · 해외 제재 (영국·캐나다·호주·EU) — 국내법 직접 금지 없음",
      "basis_text": "영국 UK FCDO(2025-05-09, AQUARIUS II)·캐나다 SEMA(2025-06-13)·호주 DFAT(2025-09-18, ELODIE I)·EU 833/2014 Art.3s(2025-10-24, #473) 등재. 국내법상 입항을 직접 금지하는 규정은 없으나 세컨더리 제재 리스크가 있어 입항 전 사실관계를 확인해 관계기관에 선제 공유.",
      "lat": 42.1523,
      "lon": 132.8574,
      "pos_label": "42.1523°N, 132.8574°E",
      "pos_kind": "exact",
      "last_seen_utc": "2026-12-28 19:25 UTC",
      "last_seen_kst": "2026-12-29 04:25 KST",
      "last_area": "러시아 코즈미노항 남동쪽 해상 — 11.1 kn · 목적지 LONGKOU(중국 룽커우)",
      "motion": "11.1 kn · 목적지 LONGKOU",
      "source_name": "TankerMap",
      "source_url": "https://tankermap.com/vessel/9346873",
      "extra_sources": [
        {
          "name": "Orteliana — 2026-12-21 대한해협 서수도 통과 (EU·UK)",
          "url": "https://orteliana.com/sanctioned-tankers/9346873/"
        }
      ],
      "history": "TankerMap: 2026-12-28 11:00 UTC 코즈미노 출항 → 19:25 UTC 42.1523°N, 132.8574°E(11.1 kn, 목적지 LONGKOU). Orteliana: 2026-12-21 대한해협 서수도 통과.",
      "status_note": "AIS 최종 보고(2026-12-28 19:25 UTC) — 실시간 자동 갱신 아님",
      "label_dir": "bottom",
      "label_dx": 100,
      "id": "R13",
      "listings": [
        {
          "org": "영국(UK FCDO)",
          "orgKey": "uk_fcdo",
          "name": "AQUARIUS II",
          "date": "2025-05-09",
          "tier": "2군"
        },
        {
          "org": "캐나다(SEMA)",
          "orgKey": "ca_sema",
          "name": "AQUARIUS II",
          "date": "2025-06-13",
          "tier": "3군"
        },
        {
          "org": "호주(DFAT)",
          "orgKey": "au_dfat",
          "name": "ELODIE I",
          "date": "2025-09-18",
          "tier": "3군"
        },
        {
          "org": "EU (러시아 그림자선단 목록)",
          "orgKey": "eu_shadow",
          "name": "ELODIE I",
          "date": "2025-10-24",
          "tier": "2군",
          "note": "Council Reg. 833/2014 Art.3s · XLII #473"
        }
      ],
      "orgs": [
        "영국(UK FCDO)",
        "캐나다(SEMA)",
        "호주(DFAT)",
        "EU (러시아 그림자선단 목록)"
      ]
    },
    {
      "imo": "9397559",
      "name": "ARIA",
      "aliases": [],
      "mmsi": "273267690",
      "callsign": "—",
      "flag": "러시아 (AIS 기준) — 등재 당시 바베이도스",
      "ship_type": "케미컬/석유제품 유조선 (Chemical/Oil Products Tanker)",
      "size": "183 m × 32 m · 50,956 DWT · 2008년 건조",
      "tier": 2,
      "domestic_basis": "국내법상 직접 금지 없음 — 달러 결제·보험·세컨더리 제재 리스크 참고(관계기관 공유)",
      "basis_title": "2군 · 해외 제재 (미국 OFAC·영국·캐나다·호주·EU) — 국내법 직접 금지 없음",
      "basis_text": "미국 OFAC SDN(2025-01-10)·영국 UK FCDO(2025-02-24)·캐나다 SEMA(2025-06-13)·호주 DFAT(2025-06-18)·EU 833/2014 Art.3s(2025-02-25, #153) 등재. 국내법상 입항을 직접 금지하는 규정은 없으나 세컨더리 제재 리스크가 있어 입항 전 사실관계를 확인해 관계기관에 선제 공유.",
      "lat": 29.9005,
      "lon": 123.2415,
      "pos_label": "29.9005°N, 123.2415°E",
      "pos_kind": "exact",
      "last_seen_utc": "2026-12-29 03:41 UTC",
      "last_seen_kst": "2026-12-29 12:41 KST",
      "last_area": "동중국해 — 상하이 남동쪽 해상 — 0.4 kn · 목적지 NAKHODKA",
      "motion": "0.4 kn · 목적지 NAKHODKA",
      "source_name": "TankerMap",
      "source_url": "https://tankermap.com/vessel/9397559",
      "extra_sources": [
        {
          "name": "Orteliana — 2026-12-20 대한해협 서수도 통과 (EU·UK·US)",
          "url": "https://orteliana.com/sanctioned-tankers/9397559/"
        }
      ],
      "history": "Orteliana: 2026-12-20 대한해협 서수도 통과. TankerMap: 2026-12-29 03:41 UTC 동중국해 29.9005°N, 123.2415°E(0.4 kn, 목적지 NAKHODKA).",
      "status_note": "AIS 최종 보고(2026-12-29 03:41 UTC) — 실시간 자동 갱신 아님",
      "label_dir": "right",
      "id": "R14",
      "listings": [
        {
          "org": "미국(OFAC SDN)",
          "orgKey": "us_ofac",
          "name": "ARIA",
          "date": "2025-01-10",
          "tier": "2군"
        },
        {
          "org": "영국(UK FCDO)",
          "orgKey": "uk_fcdo",
          "name": "ARIA",
          "date": "2025-02-24",
          "tier": "2군"
        },
        {
          "org": "캐나다(SEMA)",
          "orgKey": "ca_sema",
          "name": "Aria",
          "date": "2025-06-13",
          "tier": "3군"
        },
        {
          "org": "호주(DFAT)",
          "orgKey": "au_dfat",
          "name": "ARIA",
          "date": "2025-06-18",
          "tier": "3군"
        },
        {
          "org": "EU (러시아 그림자선단 목록)",
          "orgKey": "eu_shadow",
          "name": "ARIA",
          "date": "2025-02-25",
          "tier": "2군",
          "note": "Council Reg. 833/2014 Art.3s · XLII #153"
        }
      ],
      "orgs": [
        "미국(OFAC SDN)",
        "영국(UK FCDO)",
        "캐나다(SEMA)",
        "호주(DFAT)",
        "EU (러시아 그림자선단 목록)"
      ]
    },
    {
      "imo": "9290309",
      "name": "ROSITA",
      "aliases": [
        "THEA (영국 등재명)",
        "HULDA (캐나다 등재명)"
      ],
      "mmsi": "613223700",
      "callsign": "TJMS4",
      "flag": "카메룬 (AIS 기준) — 등재 당시 파나마",
      "ship_type": "원유 유조선 (Crude Oil Tanker)",
      "size": "244 m × 42 m · 105,941 DWT · 2004년 건조",
      "tier": 2,
      "domestic_basis": "국내법상 직접 금지 없음 — 달러 결제·보험·세컨더리 제재 리스크 참고(관계기관 공유)",
      "basis_title": "2군 · 해외 제재 (영국·캐나다·호주·EU) — 국내법 직접 금지 없음",
      "basis_text": "영국 UK FCDO(2024-11-25, THEA)·캐나다 SEMA(2025-02-21, Hulda)·호주 DFAT(2026-02-24, ROSITA)·EU 833/2014 Art.3s(2025-07-20, #347) 등재. 국내법상 입항을 직접 금지하는 규정은 없으나 세컨더리 제재 리스크가 있어 입항 전 사실관계를 확인해 관계기관에 선제 공유.",
      "lat": 36.6428,
      "lon": 122.6148,
      "pos_label": "36.6428°N, 122.6148°E",
      "pos_kind": "exact",
      "last_seen_utc": "2026-12-28 06:18 UTC",
      "last_seen_kst": "2026-12-28 15:18 KST",
      "last_area": "황해 — 산둥반도 동쪽 해상 — 0.0 kn · 목적지 KOZMINO",
      "motion": "0.0 kn · 목적지 KOZMINO",
      "source_name": "TankerMap",
      "source_url": "https://tankermap.com/vessel/9290309",
      "extra_sources": [
        {
          "name": "Orteliana — 2026-12-23 대한해협 서수도 통과 (EU·UK)",
          "url": "https://orteliana.com/sanctioned-tankers/9290309/"
        }
      ],
      "history": "TankerMap: 2026-12-05 12:32 UTC 코즈미노 출항 → 2026-12-28 06:18 UTC 황해 36.6428°N, 122.6148°E(0.0 kn, 목적지 KOZMINO). Orteliana: 2026-12-23 대한해협 서수도 통과.",
      "status_note": "AIS 최종 보고(2026-12-28 06:18 UTC) — 실시간 자동 갱신 아님",
      "label_dir": "left",
      "id": "R15",
      "listings": [
        {
          "org": "영국(UK FCDO)",
          "orgKey": "uk_fcdo",
          "name": "THEA",
          "date": "2024-11-25",
          "tier": "2군"
        },
        {
          "org": "캐나다(SEMA)",
          "orgKey": "ca_sema",
          "name": "Hulda",
          "date": "2025-02-21",
          "tier": "3군"
        },
        {
          "org": "호주(DFAT)",
          "orgKey": "au_dfat",
          "name": "ROSITA",
          "date": "2026-02-24",
          "tier": "3군"
        },
        {
          "org": "EU (러시아 그림자선단 목록)",
          "orgKey": "eu_shadow",
          "name": "ROSITA",
          "date": "2025-07-20",
          "tier": "2군",
          "note": "Council Reg. 833/2014 Art.3s · XLII #347"
        }
      ],
      "orgs": [
        "영국(UK FCDO)",
        "캐나다(SEMA)",
        "호주(DFAT)",
        "EU (러시아 그림자선단 목록)"
      ]
    }
  ],
  "not_plotted": [
    {
      "imo": "8914934",
      "name": "FAN KE",
      "aliases": [
        "EVER BRIGHT 88 (미국 OFAC 등재명)",
        "HUI DA",
        "J STAR"
      ],
      "tier": 1,
      "orgs": [
        "UN 안보리 1718",
        "미국(OFAC SDN)",
        "영국(UK FCDO)",
        "호주(DFAT)"
      ],
      "status": "공개 좌표 미확인",
      "note": "ShipInfo '좌표 없음(No position available)'. Shipnext가 27°43′47″N 121°51′14″E를 표시하나 시점 미표기 — 날짜가 확인되지 않아 지도에 표시하지 않음. Save North Korea(GFW) 최근 AIS 신호는 2018-07-15(FAN KE · Fiji).",
      "source_name": "ShipInfo",
      "source_url": "https://shipinfo.net/vessels_map_imo_8914934",
      "id": "M01",
      "listings": [
        {
          "org": "UN 안보리 1718",
          "orgKey": "un_1718",
          "name": "FAN KE",
          "date": "2018-03-30",
          "tier": "1군"
        },
        {
          "org": "미국(OFAC SDN)",
          "orgKey": "us_ofac",
          "name": "EVER BRIGHT 88",
          "date": "2016-03-16",
          "tier": "1군"
        },
        {
          "org": "영국(UK FCDO)",
          "orgKey": "uk_fcdo",
          "name": "Fan Ke",
          "date": "2018-03-30",
          "tier": "1군"
        },
        {
          "org": "호주(DFAT)",
          "orgKey": "au_dfat",
          "name": "FAN KE",
          "date": "2026-08-28",
          "tier": "1군"
        }
      ],
      "extra_sources": [
        {
          "name": "Shipnext (시점 미표기 좌표)",
          "url": "https://shipnext.com/vessel/8914934-fan-ke"
        }
      ]
    },
    {
      "imo": "8916580",
      "name": "ASIA BRIDGE 1",
      "aliases": [
        "Unit Star",
        "Asia Bridge"
      ],
      "tier": 1,
      "orgs": [
        "UN 안보리 1718",
        "미국(OFAC SDN)",
        "영국(UK FCDO)",
        "호주(DFAT)"
      ],
      "status": "공개 좌표 미확인 (선박 상태 불명)",
      "note": "ShipInfo '좌표 없음'. vesseltracker는 2019-10-02 페르시아만 마지막 관측·2021년 해체(scrapped)·2018-08-20 Total Loss로 표기. Dark Fleet Watch: 관측된 AIS 송출 없음.",
      "source_name": "ShipInfo",
      "source_url": "https://shipinfo.net/vessels_map_imo_8916580",
      "id": "M02",
      "listings": [
        {
          "org": "UN 안보리 1718",
          "orgKey": "un_1718",
          "name": "ASIA BRIDGE 1",
          "date": "2018-03-30",
          "tier": "1군"
        },
        {
          "org": "미국(OFAC SDN)",
          "orgKey": "us_ofac",
          "name": "ASIA BRIDGE 1",
          "date": "2020-12-08",
          "tier": "1군"
        },
        {
          "org": "영국(UK FCDO)",
          "orgKey": "uk_fcdo",
          "name": "Asia Bridge 1",
          "date": "2018-03-30",
          "tier": "1군"
        },
        {
          "org": "호주(DFAT)",
          "orgKey": "au_dfat",
          "name": "ASIA BRIDGE 1",
          "date": "2026-08-28",
          "tier": "1군"
        }
      ],
      "extra_sources": [
        {
          "name": "vesseltracker",
          "url": "https://www.vesseltracker.com/en/Ships/Asia-Bridge-1-8916580.html"
        }
      ]
    },
    {
      "imo": "8312227",
      "name": "VICTORY 2",
      "aliases": [
        "RYON HWA 3 (현 AIS 선명)",
        "RYONHWA3",
        "Kum Chon"
      ],
      "tier": 1,
      "orgs": [
        "대한민국 독자제재(외교부)",
        "미국(OFAC SDN)"
      ],
      "status": "공개 좌표 미확인 (운항 중단 표기)",
      "note": "Maritime Optima: 마지막 AIS 2021-09-13 05:13 UTC, 해역은 'North China'만 공개(정확 좌표 비공개), 상태 Out of service. Save North Korea(GFW) 최근 AIS 신호 2021-09-13(RYONHWA3 · North Korea).",
      "source_name": "Maritime Optima",
      "source_url": "https://maritimeoptima.com/public/vessels/pages/imo:8312227/mmsi:445202000/RYONHWA3.html",
      "id": "M03",
      "listings": [
        {
          "org": "대한민국 독자제재(외교부)",
          "orgKey": "kr_mofa",
          "name": "RYON HWA 3",
          "date": "2016-03-08",
          "tier": "1군"
        },
        {
          "org": "미국(OFAC SDN)",
          "orgKey": "us_ofac",
          "name": "VICTORY 2",
          "date": "2016-03-16",
          "tier": "1군"
        }
      ],
      "extra_sources": []
    },
    {
      "imo": "8405311",
      "name": "SAM JONG 1",
      "aliases": [
        "YUJONG1 (AIS)",
        "Dae Hung 6",
        "Tesshin Maru"
      ],
      "tier": 1,
      "orgs": [
        "UN 안보리 1718",
        "미국(OFAC SDN)",
        "영국(UK FCDO)",
        "호주(DFAT)"
      ],
      "status": "공개 좌표 미확인",
      "note": "Save North Korea(GFW) 최근 AIS 신호 2017-12-24(YUJONG1 · North Korea). 공개 AIS 페이지에 최신 좌표 없음.",
      "source_name": "Save North Korea",
      "source_url": "https://savenorthkorea.org/sanctions/ships",
      "id": "M04",
      "listings": [
        {
          "org": "UN 안보리 1718",
          "orgKey": "un_1718",
          "name": "SAM JONG 1",
          "date": "2018-03-30",
          "tier": "1군"
        },
        {
          "org": "미국(OFAC SDN)",
          "orgKey": "us_ofac",
          "name": "SAM JONG 1",
          "date": "2018-02-23",
          "tier": "1군"
        },
        {
          "org": "영국(UK FCDO)",
          "orgKey": "uk_fcdo",
          "name": "Sam Jong 1",
          "date": "2018-03-30",
          "tier": "1군"
        },
        {
          "org": "호주(DFAT)",
          "orgKey": "au_dfat",
          "name": "SAM JONG 1",
          "date": "2026-08-28",
          "tier": "1군"
        }
      ],
      "extra_sources": []
    },
    {
      "imo": "8514306",
      "name": "UNICA",
      "aliases": [
        "Dongjin",
        "Han Joo"
      ],
      "tier": 1,
      "orgs": [
        "대한민국 독자제재(외교부)",
        "EU FSF"
      ],
      "status": "지도 범위 밖 (덴마크 스카겐)",
      "note": "Wingo Marine: 2026-11-03 16:48 UTC 스카겐(동북 18 km) 오프 ≈57.8°N, 10.8°E, 목적지 KOZMINO — 공개 근사 좌표만 제공(정확 좌표는 API 유료). 동북아 지도 범위 밖.",
      "source_name": "Wingo Marine",
      "source_url": "https://wingo-marine.com/ship/unica-667001252",
      "id": "M05",
      "listings": [
        {
          "org": "대한민국 독자제재(외교부)",
          "orgKey": "kr_mofa",
          "name": "UNICA",
          "date": "2024-01-17",
          "tier": "1군"
        },
        {
          "org": "EU FSF",
          "orgKey": "eu_fsf",
          "name": "Unica",
          "date": "2022-12-12",
          "tier": "1군"
        }
      ],
      "extra_sources": []
    },
    {
      "imo": "9842176",
      "name": "VLADIMIR MONOMAKH",
      "aliases": [],
      "tier": 2,
      "orgs": [
        "미국(OFAC SDN)",
        "영국(UK FCDO)",
        "캐나다(SEMA)"
      ],
      "status": "지도 범위 밖 (남중국해)",
      "note": "TankerMap: 2026-12-28 11:51 UTC 14.5413°N, 115.2550°E, 12.3 kn, 목적지 NAKHODKA. 동북아 지도 범위 밖(남중국해).",
      "source_name": "TankerMap",
      "source_url": "https://tankermap.com/vessel/9842176",
      "id": "M06",
      "listings": [
        {
          "org": "미국(OFAC SDN)",
          "orgKey": "us_ofac",
          "name": "VLADIMIR MONOMAKH",
          "date": "2025-01-10",
          "tier": "2군"
        },
        {
          "org": "영국(UK FCDO)",
          "orgKey": "uk_fcdo",
          "name": "VLADIMIR MONOMAKH",
          "date": "2025-07-21",
          "tier": "2군"
        },
        {
          "org": "캐나다(SEMA)",
          "orgKey": "ca_sema",
          "name": "Vladimir Monomakh",
          "date": "2026-03-25",
          "tier": "3군"
        }
      ],
      "extra_sources": []
    },
    {
      "imo": "9322827",
      "name": "PERIA",
      "aliases": [
        "PICTOR (영국 등재명)",
        "ANTARES (AIS)"
      ],
      "tier": 2,
      "orgs": [
        "미국(OFAC SDN)",
        "영국(UK FCDO)",
        "캐나다(SEMA)"
      ],
      "status": "좌표 확인 (지도 미표시 — 15척 선정 외)",
      "note": "TankerMap: 2026-12-28 23:18 UTC 42.7543°N, 132.9730°E, 0.1 kn, 목적지 MURMANSK (코즈미노 인근).",
      "source_name": "TankerMap",
      "source_url": "https://tankermap.com/vessel/9322827",
      "id": "M07",
      "listings": [
        {
          "org": "미국(OFAC SDN)",
          "orgKey": "us_ofac",
          "name": "PERIA",
          "date": "2024-01-18",
          "tier": "2군"
        },
        {
          "org": "영국(UK FCDO)",
          "orgKey": "uk_fcdo",
          "name": "PICTOR",
          "date": "2025-09-12",
          "tier": "2군"
        },
        {
          "org": "캐나다(SEMA)",
          "orgKey": "ca_sema",
          "name": "PICTOR",
          "date": "2025-06-13",
          "tier": "3군"
        }
      ],
      "extra_sources": []
    },
    {
      "imo": "9312872",
      "name": "HUI HAI ATLANTIC",
      "aliases": [
        "HUIHAI ATLANTIC (영국)",
        "PROVIDER (AIS)"
      ],
      "tier": 2,
      "orgs": [
        "미국(OFAC SDN)",
        "영국(UK FCDO)",
        "캐나다(SEMA)"
      ],
      "status": "좌표 확인 (지도 미표시 — 15척 선정 외)",
      "note": "TankerMap: 2026-12-25 07:09 UTC 42.0376°N, 132.9193°E, 1.9 kn, 목적지 SINGAPORE (코즈미노 인근).",
      "source_name": "TankerMap",
      "source_url": "https://tankermap.com/vessel/9312872",
      "id": "M08",
      "listings": [
        {
          "org": "미국(OFAC SDN)",
          "orgKey": "us_ofac",
          "name": "HUI HAI ATLANTIC",
          "date": "2025-01-10",
          "tier": "2군"
        },
        {
          "org": "영국(UK FCDO)",
          "orgKey": "uk_fcdo",
          "name": "HUIHAI ATLANTIC",
          "date": "2025-07-21",
          "tier": "2군"
        },
        {
          "org": "캐나다(SEMA)",
          "orgKey": "ca_sema",
          "name": "HuiHai Atlantic",
          "date": "2025-11-06",
          "tier": "3군"
        }
      ],
      "extra_sources": []
    },
    {
      "imo": "9408530",
      "name": "EVITA",
      "aliases": [],
      "tier": 2,
      "orgs": [
        "영국(UK FCDO)",
        "캐나다(SEMA)",
        "호주(DFAT)"
      ],
      "status": "좌표 확인 (지도 미표시 — 15척 선정 외)",
      "note": "TankerMap: 2026-12-28 14:37 UTC 41.9110°N, 132.7530°E, 12.4 kn, 목적지 LONGKOU (코즈미노 출항 직후).",
      "source_name": "TankerMap",
      "source_url": "https://tankermap.com/vessel/9408530",
      "id": "M09",
      "listings": [
        {
          "org": "영국(UK FCDO)",
          "orgKey": "uk_fcdo",
          "name": "EVITA",
          "date": "2025-06-17",
          "tier": "2군"
        },
        {
          "org": "캐나다(SEMA)",
          "orgKey": "ca_sema",
          "name": "Evita",
          "date": "2026-02-19",
          "tier": "3군"
        },
        {
          "org": "호주(DFAT)",
          "orgKey": "au_dfat",
          "name": "EVITA",
          "date": "2026-02-24",
          "tier": "3군"
        }
      ],
      "extra_sources": []
    },
    {
      "imo": "9294123",
      "name": "CHONGCHON",
      "aliases": [
        "ISSOP (AIS)"
      ],
      "tier": 2,
      "orgs": [
        "영국(UK FCDO)",
        "캐나다(SEMA)"
      ],
      "status": "좌표 확인 (지도 미표시 — 15척 선정 외)",
      "note": "TankerMap: 2026-12-28 21:37 UTC 42.8720°N, 131.3954°E, 0.0 kn (블라디보스토크 남쪽).",
      "source_name": "TankerMap",
      "source_url": "https://tankermap.com/vessel/9294123",
      "id": "M10",
      "listings": [
        {
          "org": "영국(UK FCDO)",
          "orgKey": "uk_fcdo",
          "name": "CHONGCHON",
          "date": "2026-02-24",
          "tier": "2군"
        },
        {
          "org": "캐나다(SEMA)",
          "orgKey": "ca_sema",
          "name": "Chongchon",
          "date": "2026-03-25",
          "tier": "3군"
        }
      ],
      "extra_sources": []
    },
    {
      "imo": "9238052",
      "name": "CLIO",
      "aliases": [
        "FREYA (영국·캐나다 등재명)"
      ],
      "tier": 2,
      "orgs": [
        "미국(OFAC SDN)",
        "영국(UK FCDO)",
        "캐나다(SEMA)"
      ],
      "status": "좌표 확인 (지도 미표시 — 15척 선정 외)",
      "note": "TankerMap: 2026-12-09 08:47 UTC 42.1137°N, 133.1270°E, 1.0 kn (코즈미노 외항).",
      "source_name": "TankerMap",
      "source_url": "https://tankermap.com/vessel/9238052",
      "id": "M11",
      "listings": [
        {
          "org": "미국(OFAC SDN)",
          "orgKey": "us_ofac",
          "name": "CLIO",
          "date": "2025-01-10",
          "tier": "2군"
        },
        {
          "org": "영국(UK FCDO)",
          "orgKey": "uk_fcdo",
          "name": "FREYA",
          "date": "2025-09-12",
          "tier": "2군"
        },
        {
          "org": "캐나다(SEMA)",
          "orgKey": "ca_sema",
          "name": "Freya",
          "date": "2025-11-06",
          "tier": "3군"
        }
      ],
      "extra_sources": []
    }
  ]
};
