export const translations = {
  en: {
    meta: {
      pageTitle: 'Student Portfolio — Academic, Research & Creative Archive (M1)',
      skipToContent: 'Skip to main content'
    },
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      research: 'Research',
      motion: 'Motion',
      gallery: 'Gallery',
      archive: 'Archive',
      contact: 'Contact',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu'
    },
    controls: {
      languageLabel: 'Switch language to Korean',
      languageShort: 'KO',
      themeToDark: 'Switch to dark mode',
      themeToLight: 'Switch to light mode',
      musicOn: 'Music ON',
      musicOff: 'Music OFF',
      musicWaiting: 'Sound Ready',
      musicWaitingTitle: 'Autoplay was paused by browser. Click anywhere or toggle to start ambient sound.',
      musicToggleAria: 'Toggle background ambient music'
    },
    hero: {
      badge: 'M1 Foundation · Public Portfolio Architecture',
      titleLine1: 'Clarity in research.',
      titleLine2: 'Craft in visual form.',
      subtitle:
        'A structured academic and creative portfolio foundation designed to present data analysis, research reports, generated visual assets, motion studies, and interactive ebooks.',
      placeholderNote:
        'M1 Placeholder Edition — Student bio, datasets, and project outputs below use clearly marked template slots ready for M2–M7.',
      ctaPrimary: 'Explore Projects',
      ctaSecondary: 'Archive & Downloads',
      cardTitle: 'Portfolio Architecture Status',
      cardSubtitle: 'Built for Netlify static delivery · Zero backend dependencies',
      metrics: [
        { label: 'Current Stage', value: 'M1 Foundation' },
        { label: 'Next Milestone', value: 'M2 Dataset' },
        { label: 'Planned Modules', value: 'M2 — M7' }
      ]
    },
    about: {
      eyebrow: '01 · Profile & Architecture',
      title: 'Designed for academic rigor and editorial presentation.',
      lead:
        'Built for professors, classmates, and recruiters to navigate research methodology, creative craft, and downloadable artifacts in one unified experience.',
      profileTitle: 'Student Profile (Placeholder)',
      profileFields: [
        { label: 'Name', valueKey: 'name' },
        { label: 'Affiliation', valueKey: 'university' },
        { label: 'Focus', valueKey: 'role' },
        { label: 'Location', valueKey: 'location' }
      ],
      bio:
        '[Placeholder Bio] An undergraduate portfolio workspace combining quantitative data analysis, editorial layout design, motion studies, and interactive digital publishing. Personal details and verified academic records will be populated as modules M2–M7 are completed.',
      focusTitle: 'Core Disciplines',
      disciplines: [
        { title: 'Data Analysis & Research', desc: 'Reproducible pipelines, structured datasets, and clear visual reporting (M2–M3).' },
        { title: 'Generative Visual Design', desc: 'Curated prompt engineering, composition studies, and high-DPI assets (M4).' },
        { title: 'Motion & Kinetic Systems', desc: 'Editorial transitions, data storytelling reels, and timing studies (M5).' },
        { title: 'Interactive Ebooks', desc: 'Long-form digital publications with embedded figures and audio (M6).' }
      ],
      roadmapTitle: 'M1–M7 Integration Points',
      roadmapSubtitle: 'Clean modular slots prepared in M1 for upcoming milestones.'
    },
    projects: {
      eyebrow: '02 · Selected Works',
      title: 'Projects & Academic Modules',
      lead:
        'Filter across disciplines. All entries in M1 serve as structured templates without fabricated results, ready to receive verified M2–M6 deliverables.',
      filterLabel: 'Filter projects by category',
      categories: [
        { id: 'all', label: 'All' },
        { id: 'data', label: 'Data Analysis' },
        { id: 'academic', label: 'Academic' },
        { id: 'visual', label: 'Visual Design' },
        { id: 'ebook', label: 'Interactive Ebook' }
      ],
      countSuffix: 'items shown',
      inspectBtn: 'Inspect Details',
      emptyState: 'No projects match this category yet.',
      modal: {
        close: 'Close modal',
        overview: 'Overview',
        methodology: 'Planned Pipeline & Integration',
        deliverables: 'Expected Deliverables',
        statusNote: 'M1 Placeholder Notice: Real metrics, charts, and verified findings will replace this template in later milestones.',
        downloadAction: 'View Related Template in Archive'
      }
    },
    research: {
      eyebrow: '03 · Research & Data',
      title: 'Research Framework (M2–M3 Ready)',
      lead:
        'Dedicated space for dataset selection, analytical methodology, and peer-reviewable research briefs—strictly avoiding fabricated findings during M1.',
      questionLabel: 'Research Question Slot',
      datasetLabel: 'Dataset Scope',
      methodLabel: 'Methodology Slot',
      statusLabel: 'Verification Status',
      briefCta: 'Download Brief Template'
    },
    motion: {
      eyebrow: '04 · Motion Studies',
      title: 'Motion Effect Stage (M5 Ready)',
      lead:
        'Lightweight kinetic preview slots built to host upcoming motion graphics reels, UI micro-interactions, and narrative sequences in M5.',
      previewBadge: 'M5 Integration Stage',
      previewTitle: 'Kinetic Typography & Data Choreography Slot',
      previewDesc:
        'This ambient SVG preview respects reduced-motion preferences and reserves a 16:9 canvas for your M5 video or WebM/MP4 motion reel.',
      specDuration: 'Duration',
      specRatio: 'Aspect',
      specTool: 'Pipeline'
    },
    gallery: {
      eyebrow: '05 · Visual & Generated Assets',
      title: 'Editorial Gallery (M4 Ready)',
      lead:
        'Crisp vector placeholder compositions reserving aspect-ratio slots for M4 generated images, visual identity studies, and editorial plates.',
      promptLabel: 'Visual Direction Slot',
      inspectPlate: 'Plate'
    },
    archive: {
      eyebrow: '06 · Archive & Interactive Ebook',
      title: 'Downloads, Reports & Ebook Hub',
      lead:
        'Working starter templates you can download immediately, alongside dedicated slots for the M3 research report PDF and M6 interactive ebook.',
      downloadBtn: 'Download',
      upcomingBadge: 'Reserved Slot',
      availableBadge: 'Template Ready',
      ebookTitle: 'Interactive Ebook Integration (M6)',
      ebookBadge: 'M6 Reserved Module',
      ebookDesc:
        'A dedicated reader entry point reserved for the M6 interactive ebook. Once M6 is integrated, visitors will launch or embed the full spread-based publication directly from here.',
      ebookSpecs: [
        'Bilingual chapter metadata & figure synchronization',
        'Audio narration / ambient track integration',
        'Downloadable companion dataset & appendix'
      ],
      ebookBtn: 'Preview M6 Slot Status'
    },
    contact: {
      eyebrow: '07 · Contact',
      title: 'Open for academic review & collaboration.',
      lead:
        'Replace the placeholder contact details in src/data/siteConfig.js before final M7 publication.',
      emailLabel: 'Academic Email (Placeholder)',
      copyBtn: 'Copy Email',
      copiedBtn: 'Copied to Clipboard',
      mailtoBtn: 'Compose Email',
      linksLabel: 'External Profiles (Placeholder Links)',
      notice:
        'Static site notice: No personal data is collected on this M1 foundation. Links above point to configurable placeholders.'
    },
    footer: {
      builtWith: 'M1 Foundation · React + Vite · Static Netlify Ready',
      placeholderReminder: 'All student details and project outputs are clearly marked M1 placeholders.'
    }
  },
  ko: {
    meta: {
      pageTitle: '학생 포트폴리오 — 학술 · 연구 · 크리에이티브 아카이브 (M1)',
      skipToContent: '본문으로 바로가기'
    },
    nav: {
      home: '홈',
      about: '소개',
      projects: '프로젝트',
      research: '연구',
      motion: '모션',
      gallery: '갤러리',
      archive: '아카이브',
      contact: '연락처',
      menuOpen: '내비게이션 메뉴 열기',
      menuClose: '내비게이션 메뉴 닫기'
    },
    controls: {
      languageLabel: '영어로 언어 전환',
      languageShort: 'EN',
      themeToDark: '다크 모드로 전환',
      themeToLight: '라이트 모드로 전환',
      musicOn: '배경음악 ON',
      musicOff: '배경음악 OFF',
      musicWaiting: '사운드 대기',
      musicWaitingTitle: '브라우저 자동재생 정책으로 대기 중입니다. 화면을 클릭하거나 토글을 눌러 재생하세요.',
      musicToggleAria: '배경음악 켜기 및 끄기'
    },
    hero: {
      badge: 'M1 기반 구축 · 공개 포트폴리오 아키텍처',
      titleLine1: '연구의 명료함,',
      titleLine2: '시각적 완성도.',
      subtitle:
        '데이터 분석, 연구 보고서, 생성형 시각 자산, 모션 그래픽, 인터랙티브 전자책까지 단계적으로 확장할 수 있도록 설계된 대학생 포트폴리오 기반입니다.',
      placeholderNote:
        'M1 플레이스홀더 버전 — 아래의 프로필, 데이터셋, 프로젝트 항목은 M2–M7 연동을 위해 명확히 표시된 예시 슬롯입니다.',
      ctaPrimary: '프로젝트 살펴보기',
      ctaSecondary: '아카이브 및 다운로드',
      cardTitle: '포트폴리오 아키텍처 현황',
      cardSubtitle: 'Netlify 정적 배포 최적화 · 백엔드 의존성 없음',
      metrics: [
        { label: '현재 단계', value: 'M1 기반 구축' },
        { label: '다음 마일스톤', value: 'M2 데이터셋' },
        { label: '통합 로드맵', value: 'M2 — M7' }
      ]
    },
    about: {
      eyebrow: '01 · 프로필 및 구조',
      title: '학술적 엄밀함과 에디토리얼 감각의 조화.',
      lead:
        '교수님, 동료 학생, 채용 담당자가 연구 방법론과 크리에이티브 작업, 다운로드 자료를 하나의 일관된 흐름으로 탐색할 수 있도록 구성했습니다.',
      profileTitle: '학생 프로필 (플레이스홀더)',
      profileFields: [
        { label: '이름', valueKey: 'name' },
        { label: '소속', valueKey: 'university' },
        { label: '전공/역할', valueKey: 'role' },
        { label: '위치', valueKey: 'location' }
      ],
      bio:
        '[플레이스홀더 소개] 정량적 데이터 분석, 에디토리얼 레이아웃, 모션 스터디, 인터랙티브 디지털 출판을 아우르는 학부생 포트폴리오 공간입니다. 실제 인적 사항과 검증된 연구 결과는 M2–M7 진행에 따라 반영됩니다.',
      focusTitle: '핵심 영역',
      disciplines: [
        { title: '데이터 분석 및 연구', desc: '재현 가능한 분석 파이프라인과 구조화된 시각 보고서 (M2–M3).' },
        { title: '생성형 비주얼 디자인', desc: '프롬프트 설계, 구도 연구, 고해상도 시각 자산 (M4).' },
        { title: '모션 및 키네틱 시스템', desc: '에디토리얼 트랜지션, 데이터 스토리텔링 영상, 타이밍 연구 (M5).' },
        { title: '인터랙티브 전자책', desc: '시각 자료와 오디오가 결합된 장문형 디지털 출판물 (M6).' }
      ],
      roadmapTitle: 'M1–M7 연동 포인트',
      roadmapSubtitle: '후속 마일스톤을 무리 없이 연결할 수 있도록 M1에 마련된 모듈 슬롯입니다.'
    },
    projects: {
      eyebrow: '02 · 주요 작업',
      title: '프로젝트 및 학술 모듈',
      lead:
        '분야별 필터를 통해 탐색하세요. M1의 모든 항목은 과장·허위 성과 없는 구조화된 플레이스홀더이며, M2–M6 결과물로 교체할 수 있습니다.',
      filterLabel: '카테고리별 프로젝트 필터',
      categories: [
        { id: 'all', label: '전체' },
        { id: 'data', label: '데이터 분석' },
        { id: 'academic', label: '학술 과제' },
        { id: 'visual', label: '시각 디자인' },
        { id: 'ebook', label: '인터랙티브 전자책' }
      ],
      countSuffix: '개 항목 표시됨',
      inspectBtn: '상세 보기',
      emptyState: '선택한 카테고리에 해당하는 프로젝트가 없습니다.',
      modal: {
        close: '창 닫기',
        overview: '개요',
        methodology: '연동 및 파이프라인 계획',
        deliverables: '예정 산출물',
        statusNote: 'M1 플레이스홀더 안내: 실제 수치, 차트, 검증된 연구 결과는 후속 마일스톤에서 반영됩니다.',
        downloadAction: '아카이브에서 관련 템플릿 보기'
      }
    },
    research: {
      eyebrow: '03 · 연구 및 데이터',
      title: '연구 프레임워크 (M2–M3 연동 준비)',
      lead:
        '데이터셋 선정, 분석 방법론, 검증 가능한 연구 브리프를 담기 위한 전용 영역입니다. M1 단계에서는 미검증 수치를 임의로 생성하지 않습니다.',
      questionLabel: '연구 질문 슬롯',
      datasetLabel: '데이터셋 범위',
      methodLabel: '분석 방법론 슬롯',
      statusLabel: '검증 상태',
      briefCta: '연구 브리프 템플릿 다운로드'
    },
    motion: {
      eyebrow: '04 · 모션 스터디',
      title: '모션 이펙트 스테이지 (M5 연동 준비)',
      lead:
        'M5 단계에서 제작될 모션 그래픽 릴, UI 마이크로 인터랙션, 내러티브 시퀀스를 수용하기 위한 경량 프리뷰 슬롯입니다.',
      previewBadge: 'M5 연동 스테이지',
      previewTitle: '키네틱 타이포그래피 & 데이터 모션 슬롯',
      previewDesc:
        '이 SVG 프리뷰는 시스템의 동작 축소(prefers-reduced-motion) 설정을 준수하며, 추후 M5 영상(MP4/WebM)이 배치될 16:9 캔버스를 예약합니다.',
      specDuration: '러닝타임',
      specRatio: '화면비',
      specTool: '파이프라인'
    },
    gallery: {
      eyebrow: '05 · 시각 및 생성 자산',
      title: '에디토리얼 갤러리 (M4 연동 준비)',
      lead:
        'M4 단계의 생성형 이미지, 비주얼 아이덴티티, 에디토리얼 플레이트가 배치될 비율별 벡터 플레이스홀더 구성입니다.',
      promptLabel: '비주얼 디렉션 슬롯',
      inspectPlate: '플레이트'
    },
    archive: {
      eyebrow: '06 · 아카이브 및 전자책',
      title: '다운로드, 보고서 및 전자책 허브',
      lead:
        '지금 바로 내려받을 수 있는 M1 시작 템플릿과 함께, M3 연구 보고서 PDF 및 M6 인터랙티브 전자책이 연결될 전용 슬롯을 제공합니다.',
      downloadBtn: '다운로드',
      upcomingBadge: '연동 예정 슬롯',
      availableBadge: '템플릿 제공',
      ebookTitle: '인터랙티브 전자책 연동 영역 (M6)',
      ebookBadge: 'M6 예약 모듈',
      ebookDesc:
        'M6 인터랙티브 전자책을 위한 전용 진입점입니다. M6 완성 후 방문자가 이 영역에서 바로 전자책 뷰어를 실행하거나 전체 보고서를 열람할 수 있습니다.',
      ebookSpecs: [
        '한/영 챕터 메타데이터 및 시각화 도판 동기화',
        '배경 사운드 및 내레이션 트랙 연동',
        '보조 데이터셋 및 부록 파일 다운로드 지원'
      ],
      ebookBtn: 'M6 슬롯 현황 보기'
    },
    contact: {
      eyebrow: '07 · 연락처',
      title: '학술 검토 및 협업 문의를 환영합니다.',
      lead:
        'M7 최종 배포 전 src/data/siteConfig.js 파일에서 플레이스홀더 연락처와 외부 링크를 실제 정보로 교체하세요.',
      emailLabel: '학술용 이메일 (플레이스홀더)',
      copyBtn: '이메일 복사',
      copiedBtn: '클립보드에 복사됨',
      mailtoBtn: '메일 작성',
      linksLabel: '외부 프로필 (플레이스홀더 링크)',
      notice:
        '정적 사이트 안내: M1 기반 버전은 개인정보를 서버로 수집하지 않으며, 상단 링크는 설정 가능한 플레이스홀더입니다.'
    },
    footer: {
      builtWith: 'M1 기반 구축 · React + Vite · Netlify 정적 배포 준비 완료',
      placeholderReminder: '모든 학생 정보와 프로젝트 수치는 명확히 표시된 M1 플레이스홀더입니다.'
    }
  }
};
