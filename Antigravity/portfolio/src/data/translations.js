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
        resources: 'Associated Public Resources',
        noResources: 'No public files attached to this project slot yet.',
        statusNote: 'M1 Placeholder Notice: Real metrics, charts, and verified findings will replace this template in later milestones.',
        downloadAction: 'Open Full Archive'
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
      briefCta: 'Download Brief Template',
      resourcesHeading: 'Research Templates & Linked Files'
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
      unavailableBadge: 'Video file not attached yet (M5)',
      unavailableNote: 'No MP4/WebM reel is attached in M1. Select a study slot below to inspect its planned specification.',
      selectedLabel: 'Selected Slot',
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
      inspectPlate: 'Plate',
      inspectBtn: 'Inspect Plate',
      closeModal: 'Close plate preview',
      emptyState: 'No gallery plates are published yet.',
      placeholderNotice: 'M4 Placeholder Composition — Vector guide plate reserving aspect ratio before raster assets are generated.'
    },
    archive: {
      eyebrow: '06 · Archive & Interactive Ebook',
      title: 'Downloads, Reports & Ebook Hub',
      lead:
        'Browse public project resources by folder, file type, or keyword. Reserved slots stay clearly labeled until verified M2–M6 files are published.',
      searchPlaceholder: 'Search title, filename, or folder...',
      folderLabel: 'Filter archive by folder',
      allFolders: 'All Folders',
      typeFilterLabel: 'Filter by file type',
      allTypes: 'All File Types',
      typeDocs: 'Documents (PDF/MD/DOCX)',
      typeData: 'Datasets (CSV/XLSX)',
      typeSlides: 'Presentations (PPTX)',
      typeImages: 'Images',
      typeVideo: 'Video',
      typeAudio: 'Audio',
      typeCode: 'Code & Notebooks',
      typeArchives: 'Archives (ZIP)',
      sortLabel: 'Sort resources',
      sortNewest: 'Newest First',
      sortTitle: 'Title (A–Z)',
      sortType: 'File Type',
      sortSize: 'File Size',
      resetFilters: 'Reset Filters',
      countSuffix: 'public resources shown',
      emptyState: 'No resources match the current search or filter.',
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
      ebookBtn: 'Inspect M6 Project Slot'
    },
    resources: {
      availableBadge: 'File Available',
      reservedBadge: 'Reserved Slot',
      visibilityPublic: 'Public',
      visibilityPrivate: 'Private',
      previewBtn: 'Preview',
      downloadBtn: 'Download',
      closePreview: 'Close Preview',
      loadingPreview: 'Loading file preview...',
      previewError: 'Could not load preview in browser. Please use Download instead.',
      downloadRequiredNote: 'Browser preview unavailable for this format — download required.',
      downloadRequiredExplain: 'This file format cannot be reliably rendered inline in a static browser viewer. Download the file to open it in its native application.',
      notAttachedNote: 'No file attached yet — reserved slot awaiting milestone upload.',
      csvTruncated: 'Showing first 60 rows of total'
    },
    admin: {
      headerTitle: 'PORTFOLIO.M1 · ADMIN PREP',
      backToPublic: 'Public Portfolio',
      modeBadge: 'M1 Local Preparation Boundary',
      authNotConnected: 'Auth Not Connected (No Fake Login)',
      pageTitle: 'Resource Management & Upload Preparation',
      boundaryTitle: 'Static Frontend Boundary',
      boundaryNotice:
        'Static Netlify builds cannot persist uploaded files online by themselves. Files uploaded here stay in local browser session memory for preview and metadata testing only. Permanent persistence, authentication, and server-side access rules require connecting Supabase Storage + Auth in a later milestone.',
      envVarsLabel: 'Planned Public Env Vars',
      publicFilterLabel: 'Public Site Rule',
      publicFilterRule: 'Only resources marked Public appear on public pages; Private items stay hidden from visitors.',
      statTotal: 'Total Resources',
      statPublic: 'Publicly Visible',
      statPrivate: 'Private / Drafts',
      uploadHeading: 'Add or Upload Resource',
      editHeading: 'Edit Resource Metadata',
      cancelEdit: 'Cancel Edit',
      dropzoneText: 'Drag and drop a file here, or choose from your computer (session preview only)',
      chooseFileBtn: 'Select File',
      replaceHint: 'Optionally replace the attached file for this resource:',
      replaceFileBtn: 'Replace File',
      fieldTitleEn: 'Title (English)',
      fieldTitleKo: 'Title (Korean)',
      fieldDescEn: 'Description / Purpose (English)',
      fieldDescKo: 'Description / Purpose (Korean)',
      fieldFolder: 'Folder / Subfolder Path',
      fieldCategory: 'Category',
      fieldDate: 'Date',
      fieldVisibility: 'Visibility',
      fieldProjects: 'Associate with Projects',
      addResourceBtn: 'Add to Session Catalog',
      saveChangesBtn: 'Save Metadata Changes',
      catalogHeading: 'Resource Catalog',
      exportManifestBtn: 'Export JSON Manifest',
      resetCatalogBtn: 'Reset M1 Defaults',
      filterVisibility: 'Filter by visibility',
      allVisibility: 'All Visibility',
      folderFilterLabel: 'Filter by folder',
      editBtn: 'Edit',
      deleteBtn: 'Delete',
      confirmDelete: 'Remove resource',
      requireFileOrTitle: 'Select a file or enter an English title before adding.',
      addedNotice: 'Resource added to local session catalog.',
      savedNotice: 'Metadata updated in local catalog.',
      replacedNotice: 'Attached file replaced for this browser session.',
      deletedNotice: 'Resource removed from local catalog.',
      resetNotice: 'Catalog reset to default M1 resources.'
    },
    contact: {
      eyebrow: '07 · Contact',
      title: 'Open for academic review & collaboration.',
      lead:
        'Replace the placeholder contact details in src/data/siteConfig.js before final M7 publication.',
      emailLabel: 'Academic Email (Placeholder)',
      copyBtn: 'Copy Email',
      copiedBtn: 'Copied to Clipboard',
      copyFailedBtn: 'Copy Unavailable — Select Manually',
      mailtoBtn: 'Compose Email',
      linksLabel: 'External Profiles (Placeholder Slots)',
      unconfiguredTag: 'Configure in siteConfig.js',
      notice:
        'Static site notice: No personal data is collected on this M1 foundation. Unconfigured external profiles are intentionally disabled until real URLs are added.'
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
        resources: '연결된 공개 자료',
        noResources: '이 프로젝트 슬롯에 연결된 공개 파일이 아직 없습니다.',
        statusNote: 'M1 플레이스홀더 안내: 실제 수치, 차트, 검증된 연구 결과는 후속 마일스톤에서 반영됩니다.',
        downloadAction: '아카이브 전체 보기'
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
      briefCta: '연구 브리프 템플릿 다운로드',
      resourcesHeading: '연구 템플릿 및 연결 자료'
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
      unavailableBadge: '영상 파일 미연결 (M5 예정)',
      unavailableNote: 'M1 단계에서는 실제 MP4/WebM 영상이 연결되어 있지 않습니다. 아래 스터디 카드를 선택해 예정 사양을 확인할 수 있습니다.',
      selectedLabel: '선택된 슬롯',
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
      inspectPlate: '플레이트',
      inspectBtn: '플레이트 확대 보기',
      closeModal: '플레이트 미리보기 닫기',
      emptyState: '아직 공개된 갤러리 플레이트가 없습니다.',
      placeholderNotice: 'M4 플레이스홀더 구도 — 실제 래스터 이미지 생성 전 비율과 무드를 예약하는 벡터 가이드 플레이트입니다.'
    },
    archive: {
      eyebrow: '06 · 아카이브 및 전자책',
      title: '다운로드, 보고서 및 전자책 허브',
      lead:
        '폴더, 파일 형식, 키워드로 공개 자료를 탐색하세요. 아직 업로드되지 않은 M2–M6 결과물 슬롯은 상태를 명확히 구분해 표시합니다.',
      searchPlaceholder: '제목, 파일명, 폴더 검색...',
      folderLabel: '폴더별 아카이브 필터',
      allFolders: '전체 폴더',
      typeFilterLabel: '파일 형식 필터',
      allTypes: '전체 형식',
      typeDocs: '문서 (PDF/MD/DOCX)',
      typeData: '데이터셋 (CSV/XLSX)',
      typeSlides: '발표자료 (PPTX)',
      typeImages: '이미지',
      typeVideo: '비디오',
      typeAudio: '오디오',
      typeCode: '코드 및 노트북',
      typeArchives: '압축 파일 (ZIP)',
      sortLabel: '정렬 기준',
      sortNewest: '최신순',
      sortTitle: '제목순',
      sortType: '파일 형식순',
      sortSize: '파일 크기순',
      resetFilters: '필터 초기화',
      countSuffix: '개 공개 자료 표시됨',
      emptyState: '검색어 또는 필터 조건에 일치하는 자료가 없습니다.',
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
      ebookBtn: 'M6 프로젝트 슬롯 확인'
    },
    resources: {
      availableBadge: '파일 제공됨',
      reservedBadge: '예약된 슬롯',
      visibilityPublic: '공개',
      visibilityPrivate: '비공개',
      previewBtn: '미리보기',
      downloadBtn: '다운로드',
      closePreview: '미리보기 닫기',
      loadingPreview: '파일 미리보기를 불러오는 중입니다...',
      previewError: '브라우저에서 미리보기를 불러오지 못했습니다. 다운로드를 이용해 주세요.',
      downloadRequiredNote: '이 형식은 브라우저 인라인 미리보기를 지원하지 않아 다운로드가 필요합니다.',
      downloadRequiredExplain: '이 파일 형식은 정적 브라우저 뷰어에서 안전하게 렌더링할 수 없습니다. 파일을 다운로드하여 전용 프로그램에서 열어 주세요.',
      notAttachedNote: '아직 실제 파일이 연결되지 않은 예약 슬롯입니다.',
      csvTruncated: '전체 행 중 상위 60행 표시 중'
    },
    admin: {
      headerTitle: 'PORTFOLIO.M1 · 관리자 준비',
      backToPublic: '공개 포트폴리오로 돌아가기',
      modeBadge: 'M1 로컬 준비 경계',
      authNotConnected: '인증 미연결 (가짜 로그인 없음)',
      pageTitle: '자료 관리 및 업로드 준비 작업공간',
      boundaryTitle: '정적 프론트엔드 경계 안내',
      boundaryNotice:
        '정적 Netlify 배포 환경만으로는 업로드된 파일을 온라인 서버에 영구 저장할 수 없습니다. 이곳에서 추가한 파일은 현재 브라우저 세션 메모리에만 유지되어 미리보기와 메타데이터 구성 테스트 용도로 동작합니다. 영구 저장 및 인증은 후속 마일스톤에서 Supabase Storage + Auth 연동으로 구현됩니다.',
      envVarsLabel: '연동 예정 공개 환경변수',
      publicFilterLabel: '공개 페이지 필터 규칙',
      publicFilterRule: '공개(Public)로 설정된 자료만 공개 페이지에 표시되며, 비공개(Private) 항목은 방문자에게 노출되지 않습니다.',
      statTotal: '전체 자료',
      statPublic: '공개 노출',
      statPrivate: '비공개 / 초안',
      uploadHeading: '자료 추가 및 업로드',
      editHeading: '자료 메타데이터 수정',
      cancelEdit: '수정 취소',
      dropzoneText: '여기에 파일을 드래그하거나 컴퓨터에서 선택하세요 (현재 세션 미리보기 전용)',
      chooseFileBtn: '파일 선택',
      replaceHint: '이 자료에 연결된 파일을 다른 파일로 교체할 수 있습니다:',
      replaceFileBtn: '파일 교체',
      fieldTitleEn: '제목 (영문)',
      fieldTitleKo: '제목 (한국어)',
      fieldDescEn: '설명 / 목적 (영문)',
      fieldDescKo: '설명 / 목적 (한국어)',
      fieldFolder: '폴더 / 하위 폴더 경로',
      fieldCategory: '카테고리',
      fieldDate: '날짜',
      fieldVisibility: '공개 상태',
      fieldProjects: '연결할 프로젝트',
      addResourceBtn: '세션 카탈로그에 추가',
      saveChangesBtn: '메타데이터 저장',
      catalogHeading: '자료 카탈로그',
      exportManifestBtn: 'JSON 매니페스트 내보내기',
      resetCatalogBtn: 'M1 기본값으로 초기화',
      filterVisibility: '공개 상태 필터',
      allVisibility: '전체 상태',
      folderFilterLabel: '폴더 필터',
      editBtn: '수정',
      deleteBtn: '삭제',
      confirmDelete: '다음 자료를 삭제하시겠습니까:',
      requireFileOrTitle: '추가하기 전에 파일을 선택하거나 영문 제목을 입력해 주세요.',
      addedNotice: '로컬 세션 카탈로그에 자료가 추가되었습니다.',
      savedNotice: '로컬 카탈로그 메타데이터가 저장되었습니다.',
      replacedNotice: '현재 브라우저 세션의 연결 파일이 교체되었습니다.',
      deletedNotice: '로컬 카탈로그에서 자료가 삭제되었습니다.',
      resetNotice: '기본 M1 자료 목록으로 초기화되었습니다.'
    },
    contact: {
      eyebrow: '07 · 연락처',
      title: '학술 검토 및 협업 문의를 환영합니다.',
      lead:
        'M7 최종 배포 전 src/data/siteConfig.js 파일에서 플레이스홀더 연락처와 외부 링크를 실제 정보로 교체하세요.',
      emailLabel: '학술용 이메일 (플레이스홀더)',
      copyBtn: '이메일 복사',
      copiedBtn: '클립보드에 복사됨',
      copyFailedBtn: '복사 제한됨 — 직접 선택하세요',
      mailtoBtn: '메일 작성',
      linksLabel: '외부 프로필 (플레이스홀더 슬롯)',
      unconfiguredTag: 'siteConfig.js에서 설정 필요',
      notice:
        '정적 사이트 안내: M1 기반 버전은 개인정보를 서버로 수집하지 않으며, 실제 URL이 설정되지 않은 외부 프로필 슬롯은 오작동 방지를 위해 비활성화되어 있습니다.'
    },
    footer: {
      builtWith: 'M1 기반 구축 · React + Vite · Netlify 정적 배포 준비 완료',
      placeholderReminder: '모든 학생 정보와 프로젝트 수치는 명확히 표시된 M1 플레이스홀더입니다.'
    }
  }
};
