// 사이트의 모든 문구는 이 파일에서 관리합니다.
// 사진은 assets/ 폴더에 넣고 경로를 적으면 표시됩니다. 예: photo: "assets/profile.jpg"
const LINK = {
  press: "https://stealien.com/press/421ecbe7b1188014a748ed6ec3e0bd31",
  techblog: "https://stealien.com/blog/405ecbe7b11880e59a71d56b8b366074",
  advisory: "https://github.com/openclaw/openclaw/security/advisories/GHSA-4r25-35qc-fr6j",
  cveNaver: "https://blog.naver.com/stealien_official/224488518979",
  cveInsta: "https://www.instagram.com/p/DgEg2zFknjx/",
  cveFacebook: "https://www.facebook.com/share/p/1MMUgX13dp/",
  cveLinkedin: "https://www.linkedin.com/feed/update/urn:li:activity:7530502569404706816",
  cveX: "https://x.com/stealien/status/2124774761976963463",
  patent: "https://www.instagram.com/p/Dcc2QNvEeY9/",
  kodas: "https://blog.naver.com/stealien_official/224451346983",
  conference: "https://blog.naver.com/stealien_official/224470621426",
  indonesia: "https://www.instagram.com/p/DZtbuAWj7XN/",
  kisaCamp: "https://www.instagram.com/p/DL9i-ANSLEq/",
};

window.PORTFOLIO = {
  meta: { title: "조용엽 | 보안 R&D 포트폴리오", slogan: "From Research to Results" },

  hero: {
    headline: ["보안 연구를 기획하고 이끌어,", "{성과로 완성}합니다."], // { } 안은 강조색
    intro: [
      "스틸리언에서 보안사업팀장으로 국제 해킹방어대회 등 보안사업을 이끌었고, 2026년에는 연구과제팀 책임연구원으로 국가 R&D 과제 2건의 실무책임을 맡았습니다.",
      "연구 성과를 특허, 소프트웨어 등록, 시제품으로 남기는 한편 기업부설연구소 재설립으로 연구 조직의 기반을 다졌습니다. 2027년 1월부터는 총괄팀장(본부장 대행)으로 R&D사업본부를 이끕니다.",
    ],
    stats: [
      { value: "2년 2개월", label: "스틸리언 보안 사업 · 연구", desc: "보안사업팀장, 연구과제팀 책임연구원을 거쳐 총괄팀장(본부장 대행)", period: "2024.11-현재" },
      { value: "7건", label: "사업 · 연구과제 수행", desc: "국가 R&D 2건, 위탁연구 1건, 해킹방어대회 2건, 비공개 사업 2건", period: "" },
    ],
    keywords: ["국가 R&D", "사업 PL", "과제 기획", "연구 행정", "취약점 연구"],
  },

  profile: {
    name: "조용엽",
    photo: "", // 프로필 사진 경로
    facts: [
      ["직무", "보안 R&D · 사업 총괄"],
      ["직책", "총괄팀장 (본부장 대행)"],
      ["경력", "2년 2개월"],
    ],
    sub: "(주)스틸리언 · R&D사업본부 총괄팀장 (본부장 대행)",
    totalCareer: "스틸리언 2년 2개월",
    careers: [
      { period: "2027.01 ~", org: "(주)스틸리언", pos: "R&D사업본부 총괄팀장 (본부장 대행)", len: "", tag: "본부 총괄" },
      { period: "2026.01 ~ 2026.12", org: "(주)스틸리언", pos: "연구과제팀 책임연구원", len: "1년", tag: "연구과제 실무책임" },
      { period: "2024.11 ~ 2025.12", org: "(주)스틸리언", pos: "보안사업팀 팀장", len: "1년 2개월", tag: "보안사업 운영" },
    ],
    educations: [{ period: "2024 졸업", org: "Macquarie University", pos: "Cybersecurity 전공 · 졸업", len: "", tag: "" }],
    certsLabel: "자격 · 성과",
    certs: [
      { date: "2026.11", name: "특허 출원 3건", issuer: "10-2026-0129745 · 10-2026-0135250 · 10-2026-0227410" },
      { date: "2026.09", name: "CVE-2026-100558", issuer: "OpenClaw 취약점 제보" },
      { date: "2026", name: "CISC-W 2026 논문 · 주저자", issuer: "Juliet 기반 LLM 취약점 경고 판정 평가에서 표면 단서의 영향 분석" },
      { date: "2026", name: "CISC-W 2026 논문 · 공동저자 3편", issuer: "N²SF 통제항목 보완 방안 제안 외 2편" },
      { date: "2024", name: "시큐리티 아카데미 4기 수료", issuer: "KISIA" },
      { date: "2023", name: "Microsoft SC-900", issuer: "Security, Compliance, and Identity Fundamentals" },
    ],
  },

  about: {
    title: "보안사업 PL에서 R&D 총괄로",
    lead: "사업 현장에서 시작해 연구개발로 넓혀 온 과정과 앞으로의 방향을 담았습니다.",
    steps: [
      {
        when: "2024.11 –\n2025.12",
        role: "보안사업팀장",
        len: "1년 2개월",
        title: "사업을 끝까지 책임지는 법을 배운 시간",
        body: "보안사업팀장이자 사업 PL로 제3회 ASEAN Cyber Shield 해킹방어대회와 영남권 해킹방어대회 등 보안사업을 운영했습니다. 주관기관과 약속한 일정과 품질을 지키며 사업 관리의 기본기를 다졌습니다.",
      },
      {
        when: "2026.01",
        role: "전환점",
        len: "",
        title: "사업에서 연구로",
        body: "사업 운영 경험을 바탕으로 연구과제팀으로 옮겨, 기술을 직접 만들고 성과로 남기는 연구개발로 영역을 넓혔습니다.",
      },
      {
        when: "2026.01 –\n2026.12",
        role: "책임연구원",
        len: "1년",
        title: "연구 성과와 운영 기반을 함께 만든 한 해",
        body: "국가 R&D 과제 2건의 실무책임자로 과업 일정 준수율 100%를 지켰고, 특허·소프트웨어 등록·시제품으로 성과를 남겼습니다. 동시에 기업부설연구소를 재설립해 연구 조직의 기반을 정비했습니다.",
      },
      {
        when: "2027.01 ~",
        role: "총괄팀장 (본부장 대행)",
        len: "",
        title: "지금, 그리고 앞으로",
        body: "2027년 1월부터 총괄팀장(본부장 대행)으로 R&D사업본부를 이끕니다. 사업과 연구를 모두 경험한 시각으로, 연구가 성과로 이어지고 성과가 다음 과제로 이어지는 조직을 만들고자 합니다.",
      },
    ],
    closing: [
      "사업을 운영하면서는 약속한 일정과 품질을 지키는 일이 신뢰의 출발점이라는 것을, 연구를 수행하면서는 좋은 기술도 산출물과 권리로 남겨야 다음 단계로 이어진다는 것을 배웠습니다.",
      "사업과 연구를 모두 경험한 시각으로, 연구가 성과가 되고 성과가 다시 새로운 사업과 과제로 이어지는 조직을 만드는 데 기여하고 싶습니다.",
    ],
  },

  work: {
    title: "주요 업무 및 프로젝트",
    lead: "6개 업무 영역별 수행 내용을 담았습니다. 책 표지를 누르면 상세 내용이 열립니다.",
    items: [
      {
        category: "국가 R&D",
        title: "킬스위치\n기술개발",
        sub: "IITP 과제 · 실무책임자",
        summary: "무인이동체가 제어권을 잃었을 때 중요정보를 완전히 소거하는 킬스위치 기술개발 과제의 실무책임을 맡았습니다.",
        detail: {
          period: "2026.01 – 수행 중",
          role: "실무책임자",
          tasks: ["산출물 제작 및 과업 일정 총괄", "연구노트 작성 및 관리", "특허 · 소프트웨어 등록 등 지식재산 확보", "기술문서 작성"],
          sections: [
            {
              h: "과제 개요",
              items: ["과제명: 무인이동체 제어권 상실시 중요정보 완전소거를 위한 킬스위치 기술개발", "전문기관: 정보통신기획평가원(IITP)"],
            },
            {
              h: "2026년 성과",
              items: [
                "전체 과업 일정 준수율 100%",
                "소프트웨어 등록 4건",
                "특허 1건: 무선 네트워크 단말 및 관리 프레임 정보 처리 방법 (10-2026-0129745)",
                "기술문서 1건, 연구노트 제작",
              ],
            },
          ],
        },
      },
      {
        category: "국가 R&D",
        title: "K-RMF 준수 평가\n자동화 도구",
        coverTitle: "K-RMF\n준수 평가\n자동화 도구",
        sub: "IITP 과제 · 실무책임자",
        summary: "국방 사이버보안 위험관리 제도(K-\u2060RMF) 준수 평가를 자동화하는 도구 개발 과제의 실무책임을 맡았습니다.",
        detail: {
          lead: "국방 사이버보안 위험관리 제도(K-\u2060RMF) 준수 평가를 자동화하는 도구 개발 과제의 실무책임을 맡아, 3차년도(2026년) 성과지표 7개 항목을 모두 달성했습니다.",
          period: "2026.01 – 수행 중",
          role: "실무책임자",
          tasks: ["산출물 제작 및 과업 일정 총괄", "시제품 · 벤치마크 제작", "특허 · 소프트웨어 등록 등 지식재산 확보", "연구 성과 홍보"],
          sections: [
            {
              h: "과제 개요",
              items: [
                "과제명: 국방 사이버보안 위험관리 제도(K-RMF) 준수 평가 자동화 도구 개발",
                "전문기관: 정보통신기획평가원(IITP)",
                "국가와 기관마다 다른 사이버보안 기준 사이의 대응 관계를 효율적으로 비교·검증하는 기술 연구",
              ],
            },
            {
              h: "정량 성과",
              note: "3차년도(2026년) 성과지표 7개 항목을 모두 달성했고, 전체 과업 일정 준수율은 100%입니다.",
              // 성과지표 타일: label(지표) · value(실적) · target(목표 대비)
              kpis: [
                { label: "국내 특허 출원", value: "2건", target: "목표 2건 달성" },
                { label: "국내 특허 등록", value: "1건", target: "목표 1건 달성" },
                { label: "상용화", value: "1억 원", target: "목표 1억 원 달성" },
                { label: "성과 홍보", value: "4건", target: "목표 4건 달성" },
                { label: "시제품", value: "2건", target: "목표 2건 달성" },
                { label: "소프트웨어 등록", value: "2건", target: "목표 2건 달성" },
                { label: "기술문서", value: "2건", target: "목표 2건 달성" },
                { label: "과업 일정 준수율", value: "100%", target: "전체 과업 기준" },
              ],
            },
            {
              h: "정성 성과",
              items: [
                "과제 핵심 기술 2건을 특허로 출원해 권리 확보: 통제항목 간 의미론적 등가성 검증(2026.07), 보안 점검 콘텐츠의 정합성 및 점검 결과의 유효성 검증(2026.11)",
                "연구 결과를 시제품 2건으로 구현하고, Rocky Linux·RHEL 등 운영체제 대상 벤치마크 2건 제작",
                "소프트웨어 등록 2건과 기술문서 2건으로 결과물을 정리해 연구 성과를 지식재산으로 축적",
                "성과 홍보 4건으로 연구 결과를 대외에 공유",
                "실무책임자로 산출물 제작과 과업 일정을 총괄해 3차년도 목표를 일정 지연 없이 완수",
              ],
              // 출원번호통지서 첫 장. 접수번호·출원인·대리인·다른 발명자는 가린 사본입니다.
              docs: [
                {
                  label: "증빙 · 2026.07.22 출원",
                  title: "특허 출원번호통지서",
                  note: "이종 사이버보안 통제항목 간의 의미론적 등가성 검증 방법 및 시스템 · 10-\u20602026-\u20600135250",
                  cap: "특허 출원번호통지서 · 10-2026-0135250",
                  src: "assets/patent-application-notice.jpg",
                  thumb: "assets/patent-application-notice-thumb.jpg",
                },
                {
                  label: "증빙 · 2026.11.13 출원",
                  title: "특허 출원번호통지서",
                  note: "보안 점검 콘텐츠의 정합성 및 점검 결과의 유효성 검증 장치 및 방법 · 10-\u20602026-\u20600227410",
                  cap: "특허 출원번호통지서 · 10-2026-0227410",
                  src: "assets/patent-application-notice-2.jpg",
                  thumb: "assets/patent-application-notice-2-thumb.jpg",
                },
              ],
              links: [{ label: "특허 출원 소식", url: LINK.patent }],
            },
          ],
        },
      },
      {
        category: "연구 기획",
        title: "신규 과제\n기획 · 수주",
        sub: "6건 기획 · 2건 선정",
        summary: "신규 연구과제 6건을 기획해 2건이 선정되었고, KAIST 위탁연구를 수주해 수행하고 있습니다.",
        detail: {
          lead: "AI 기반 보안, 국방, 양자 등 여러 분야에서 신규 연구과제 6건을 기획했습니다. 과제 발굴부터 제안서 작성과 제출까지 맡아 2건이 선정되었고, 그 가운데 KAIST 위탁연구를 수주해 수행하고 있습니다.",
          period: "2026.01 – 2026.12",
          role: "과제 기획 · 제안",
          tasks: ["신규 과제 발굴 및 기획", "제안서 작성 및 제출", "수주 과제 착수 및 수행"],
          sections: [
            {
              h: "선정 과제 · 2건",
              // 과제별 블록: 과제명 · 기관 · 결과(결과는 선택)
              projects: [
                {
                  name: "사이버 공격 전용 합성 데이터 생성 도구 개발 및 고도화",
                  kind: "위탁연구 용역",
                  orgLabel: "기관",
                  org: "한국과학기술원(KAIST)",
                  roleLabel: "결과",
                  role: "수주 · 수행 중",
                  scope: "2026.08부터 연구원으로 참여",
                },
                {
                  name: "첨단 GPU 활용 지원 사업",
                  orgLabel: "기관",
                  org: "정보통신산업진흥원(NIPA)",
                  roleLabel: "결과",
                  role: "선정",
                  scope: "선정 이후 회사 사정으로 참여 철회",
                },
              ],
            },
            {
              h: "후속 참여 예정 · 1건",
              projects: [
                {
                  name: "AI인글라스",
                  orgLabel: "기관",
                  org: "한국전자통신연구원(ETRI)",
                  roleLabel: "결과",
                  role: "2028년 참여로 조정",
                  scope: "선행 연구가 먼저 진행되어 보안 분야 참여 시점 조정",
                },
              ],
            },
            {
              // 결과 줄 없이 과제명과 기관만 적습니다.
              h: "기획·제안 과제 · 3건",
              projects: [
                {
                  name: "AI 기반 K-\u2060RMF 자동화, 사이버 위협 탐지 및 방책추천 에이전트",
                  orgLabel: "기관",
                  org: "정보통신기획평가원(IITP)",
                },
                {
                  name: "네트워크 공격 대응을 위한 침입감내 기술",
                  orgLabel: "기관",
                  org: "국방과학연구소(ADD)",
                },
                {
                  name: "양자 알고리즘을 활용한 보안 취약점 탐지 및 대응 최적화",
                  kind: "양자이득",
                  orgLabel: "기관",
                  org: "과학기술정보통신부(MSIT)",
                  facts: [["구성", "고려대학교 · 노르마 · 스틸리언 컨소시엄"]],
                },
              ],
            },
          ],
        },
      },
      {
        category: "연구 행정",
        title: "전문연구사업자 신고 ·\n기업부설연구소 재설립",
        coverTitle: "전문연구사업자\n신고 ·\n기업부설연구소\n재설립",
        sub: "규정 제정 · R&D 자격 확보",
        summary: "전문연구사업자 신고와 기업부설연구소 재설립을 직접 추진해 2026년 9월 두 자격을 모두 확보하고, 운영 규정을 제정해 연구 조직의 제도적 기반을 마련했습니다.",
        detail: {
          // lead: 책을 펼쳤을 때 보이는 소개 글 (없으면 summary를 씁니다)
          lead: "연구 조직이 정부 R&D 과제와 세제·인력 지원 제도를 활용하려면 법이 정한 자격부터 갖춰야 합니다. 요건 검토와 서류 작성, 신청·신고까지 전 과정을 맡아 2026년 9월 전문연구사업자 신고와 기업부설연구소 인정을 모두 마쳤고, 운영 규정을 제정해 연구소 운영의 기준을 세웠습니다.",
          period: "2026",
          role: "연구행정 담당",
          tasks: ["제도별 법정 요건 검토 및 추진 계획 수립", "신청·신고 서류 작성 및 제출", "소관 기관 대응", "연구소 운영 규정 제정"],
          sections: [
            {
              h: "확보한 자격",
              // 자격별 블록: 이름 · 발급기관 · 결과 · 추가 항목(facts) · 증빙 문서(doc)
              // 증빙 이미지는 회사명·대표자·소재지·번호·직인을 가린 사본입니다. 원본 파일은 올리지 않습니다.
              projects: [
                {
                  name: "전문연구사업자 신고",
                  kind: "주문연구 · 공학 연구개발업",
                  orgLabel: "발급기관",
                  org: "과학기술정보통신부",
                  roleLabel: "결과",
                  role: "신고 완료",
                  scope: "2026.09.02 신고증 발급",
                  facts: [
                    ["유효기간", "2029.09.01까지 (3년)"],
                    ["근거", "연구산업진흥법 제6조제1항"],
                  ],
                  doc: {
                    title: "전문연구사업자 신고증",
                    note: "식별 정보 가림 처리 · 눌러서 크게 보기",
                    src: "assets/cert-research-business.jpg?v=2",
                    thumb: "assets/cert-research-business-thumb.jpg?v=2",
                  },
                },
                {
                  name: "기업부설연구소 재설립",
                  kind: "인정서 취득",
                  orgLabel: "발급기관",
                  org: "한국산업기술진흥협회(KOITA)",
                  roleLabel: "결과",
                  role: "인정 완료",
                  scope: "2026.08.11 신청 → 2026.09.21 인정",
                  facts: [["근거", "기업부설연구소등의 연구개발 지원에 관한 법률 제7조제1항"]],
                  doc: {
                    title: "기업부설연구소 인정서",
                    note: "식별 정보 가림 처리 · 눌러서 크게 보기",
                    src: "assets/cert-rnd-lab.jpg?v=2",
                    thumb: "assets/cert-rnd-lab-thumb.jpg?v=2",
                  },
                },
              ],
            },
            {
              h: "사업적 효과",
              items: [
                "연구·인력개발비 세액공제 적용 요건 확보",
                "국가 R&D 과제 신청 자격 확보",
                "전문연구요원 채용 기반 확보",
                "연구산업진흥법에 따른 전문연구사업자 지원 대상 자격 확보",
                "운영 규정 제정으로 연구소 운영 기준 명문화",
              ],
            },
          ],
        },
      },
      {
        category: "보안사업",
        title: "국제 해킹방어대회\n운영",
        coverTitle: "국제\n해킹방어대회\n운영",
        sub: "사업 PL · KISA · 한국남부발전",
        summary: "보안사업팀장이자 사업 PL로 제3회 ASEAN Cyber Shield(ACS) 국제 해킹방어대회와 영남권 해킹방어대회를 준비부터 운영까지 이끌었습니다.",
        detail: {
          period: "2025.01 – 2025.12",
          role: "사업 PL · 보안사업팀장",
          tasks: ["사업 총괄 및 일정 관리", "주관기관 협의 및 대응", "대회 준비부터 운영까지 전 과정 관리"],
          sections: [
            {
              h: "수행 사업",
              // 사업별 블록: 사업명 · 주관기관 · 역할 (video는 선택)
              projects: [
                {
                  name: "제3회 ASEAN Cyber Shield (ACS)",
                  kind: "국제 해킹방어대회",
                  org: "한국인터넷진흥원(KISA)",
                  role: "사업 PL",
                  scope: "아세안 10개국 160명이 참가한 국제 대회에서 예·본선 문제 출제, 서버 운영, 답안 검증까지 운영 전반 관리 총괄",
                  video: {
                    label: "ACS 대회 영상",
                    title: "2025 ASEAN Cyber Shield Hacking Contest",
                    note: "ACS 공식 채널 · YouTube",
                    url: "https://www.youtube.com/watch?v=nSDQFRcRYNU",
                  },
                },
                {
                  name: "영남권 대상 해킹방어대회",
                  org: "한국남부발전",
                  role: "사업 PL",
                  scope: "대회 준비와 운영, 주관기관 협의, 일정 관리까지 사업 전반 관리 총괄",
                },
              ],
              items: ["그 외 비공개 사업 2건 수행"],
            },
            {
              h: "대외 협력",
              items: ["KISA CAMP(Cybersecurity Alliance for Mutual Progress) Business Meeting & Networking 참여"],
              links: [{ label: "스틸리언 소식 (2025.07)", url: LINK.kisaCamp }],
            },
          ],
        },
      },
      {
        category: "성과 확산",
        title: "취약점 제보와\n학술 발표",
        sub: "CVE-2026-100558 · CISC-W 2026",
        summary: "글로벌 AI 에이전트 플랫폼 OpenClaw의 보안 취약점을 발견·제보해 CVE를 발급받았고, 동계학술대회(CISC-W 2026)에서 주저자 1편, 공동저자 3편의 논문을 발표했습니다.",
        detail: {
          period: "2026",
          role: "취약점 연구 · 논문 발표",
          tasks: ["오픈소스 취약점 분석 및 제보", "기술블로그 분석 글 작성", "학술대회 논문 발표", "전시 · 간담회 등 대외 활동"],
          sections: [
            {
              h: "OpenClaw 취약점 (CVE-2026-100558)",
              items: [
                "OpenClaw Gateway에서 인증 없이 서버 소켓을 점유해 서비스 장애를 일으킬 수 있는 취약점을 발견해 제보",
                "CVSS 3.1 기준 7.5(High), 공식 패치(2026.8.1)에 반영",
                "원인 분석부터 검증, 패치 분석까지 스틸리언 UFO 기술블로그에 공개",
              ],
              links: [
                { label: "공식 보도", url: LINK.press },
                { label: "기술블로그", url: LINK.techblog },
                { label: "보안 권고문", url: LINK.advisory },
                { label: "네이버블로그", url: LINK.cveNaver },
                { label: "인스타그램", url: LINK.cveInsta },
                { label: "페이스북", url: LINK.cveFacebook },
                { label: "링크드인", url: LINK.cveLinkedin },
                { label: "X", url: LINK.cveX },
              ],
            },
            {
              h: "학술 발표",
              items: [
                "CISC-W 2026 동계학술대회 논문 4편 (주저자 1편 · 공동저자 3편)",
                "[주저자] Juliet 기반 LLM 취약점 경고 판정 평가에서 표면 단서의 영향 분석",
                "[공동저자] 국외 사이버보안 통제체계 정합성 분석 기반 N²SF 통제항목 보완 방안 제안",
                "[공동저자] 한글 표기 변형을 이용한 대규모 언어모델 안전정렬 우회 가능성 분석: 이해도·순응도 분리 측정과 유효 우회율",
                "[공동저자] 커널 BPF struct_ops 확장의 위임 경계: 검증 책임 분산에 대한 위협 모델",
              ],
              links: [{ label: "발표 소식", url: LINK.conference }],
              images: [], // 예: ["assets/cisc-w-talk.jpg", "assets/cisc-w-badge.jpg"]
            },
            {
              h: "대외 활동",
              items: [
                "2026 KODAS 참가: 해외 바이어에 AI·방산 보안 기술 소개",
                "한-인니 AI 기반 보안 연구 간담회: 인도네시아 보안 전문가들과 AI 기반 보안 연구 협력 방안 논의",
              ],
              links: [
                { label: "KODAS 참가 소식", url: LINK.kodas },
                { label: "한-인니 간담회 소식", url: LINK.indonesia },
              ],
            },
          ],
        },
      },
    ],
  },

  fit: {
    title: "보안 R&D를 완성하는 핵심 역량",
    lead: "과제를 약속대로 끝내고, 성과로 남기고, 다음 과제로 잇는 역량을 실무에서 쌓았습니다.",
    items: [
      {
        title: "약속한 과업을 끝까지 지키는 일정 · 산출물 관리",
        body: "국가 R&D 과제 2건의 실무책임자로 산출물 제작과 일정을 총괄해 전체 과업 일정 준수율 100%를 달성했습니다.",
        projects: [1, 2],
      },
      {
        title: "연구를 권리와 결과물로 남기는 성과화",
        body: "연구 결과를 특허 출원 3건, 소프트웨어 등록 6건, 시제품 2건, 기술문서 3건으로 남겨 과제 성과가 자산으로 이어지도록 했습니다.",
        projects: [1, 2],
      },
      {
        title: "새로운 과제를 발굴해 수주로 잇는 기획력",
        body: "한 해 동안 신규 과제 6건을 기획해 2건이 선정되었고, KAIST 위탁연구 수주로 이어졌습니다.",
        projects: [3],
      },
      {
        title: "연구 조직의 기반을 만드는 운영 역량",
        body: "기업부설연구소를 재설립하고 운영 규정을 제정해 R&D 과제 신청 자격과 전문연구요원 채용 기반을 확보했고, 전문연구사업자 신고도 함께 맡았습니다.",
        projects: [4],
      },
      {
        title: "사업 현장을 이끄는 리더십과 대외 소통",
        body: "보안사업팀장이자 사업 PL로 국제 해킹방어대회를 운영했고, 취약점 제보와 논문 발표, 전시 참가로 연구 성과를 외부에 알렸습니다.",
        projects: [5, 6],
      },
    ],
  },

  values: {
    quote: "좋은 연구는 약속을 지키는 데서 시작해, 쓰이는 결과로 완성된다고 믿습니다.",
    body: "과제의 일정과 산출물을 지키는 일, 연구 결과를 권리와 제품으로 남기는 일, 그 과정을 뒷받침하는 운영까지 모두 연구의 일부라고 생각합니다. 눈에 띄는 성과만큼 그 성과를 가능하게 하는 기반을 함께 챙겨 왔습니다.",
    items: [
      { title: "약속을 지키는 책임감", body: "정해진 일정과 산출물을 끝까지 지키고, 맡은 과업은 책임지고 마무리합니다." },
      { title: "결과로 남기는 연구", body: "연구가 보고서에 머물지 않도록 특허, 소프트웨어, 시제품으로 남깁니다." },
      { title: "기반부터 다지는 운영", body: "제도와 프로세스를 정비해 연구자가 연구에 집중할 수 있는 환경을 만듭니다." },
      { title: "현장에서 찾는 문제의식", body: "사업 현장의 경험과 직접 써 본 기술에서 연구 주제를 찾습니다." },
      { title: "함께 나누는 성과", body: "취약점 제보, 기술블로그, 논문 발표로 연구 결과를 공유합니다." },
    ],
  },

  contact: {
    message: [
      "연구가 성과로 이어지려면 기술만큼이나 계획과 실행, 그리고 그것을 뒷받침하는 운영이 필요합니다.",
      "사업과 연구 현장에서 쌓은 경험을 바탕으로, 더 많은 연구가 더 좋은 결과로 완성되도록 이끌겠습니다.",
    ],
    phone: "", // 비워 두면 표시하지 않습니다
    email: "hg024710@gmail.com",
    links: [
      { label: "STEALIEN", url: "https://stealien.com" },
      { label: "기술블로그 글", url: LINK.techblog },
    ],
  },
};
