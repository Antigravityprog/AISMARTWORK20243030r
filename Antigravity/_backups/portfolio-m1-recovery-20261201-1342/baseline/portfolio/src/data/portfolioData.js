export const roadmapMilestones = [
  {
    id: 'M1',
    status: 'current',
    title: { en: 'Foundation & Architecture', ko: '기반 구축 및 아키텍처' },
    detail: {
      en: 'Responsive layout, bilingual toggle, light/dark theme, audio engine, Netlify setup.',
      ko: '반응형 레이아웃, 한/영 전환, 라이트/다크 테마, 오디오 엔진, Netlify 구성.'
    }
  },
  {
    id: 'M2',
    status: 'upcoming',
    title: { en: 'Dataset & Topic Selection', ko: '데이터셋 및 연구 주제 선정' },
    detail: {
      en: 'Define verified public/academic dataset, schema, and research questions.',
      ko: '검증된 공공·학술 데이터셋, 스키마, 핵심 연구 질문 확정.'
    }
  },
  {
    id: 'M3',
    status: 'upcoming',
    title: { en: 'Data Analysis & Report', ko: '데이터 분석 및 연구 보고서' },
    detail: {
      en: 'Reproducible analysis scripts, statistical visuals, and downloadable PDF brief.',
      ko: '재현 가능한 분석 스크립트, 통계 시각화 및 다운로드용 보고서 작성.'
    }
  },
  {
    id: 'M4',
    status: 'upcoming',
    title: { en: 'Generated Visual Assets', ko: '생성형 이미지 및 시각 자산' },
    detail: {
      en: 'Populate Gallery plates with curated generative imagery and art direction.',
      ko: '생성형 아트워크와 일관된 비주얼 디렉션으로 갤러리 플레이트 구성.'
    }
  },
  {
    id: 'M5',
    status: 'upcoming',
    title: { en: 'Motion Effect', ko: '모션 이펙트 제작' },
    detail: {
      en: 'Integrate motion graphics reels and kinetic visual storytelling.',
      ko: '모션 그래픽 릴 및 키네틱 데이터 스토리텔링 영상 통합.'
    }
  },
  {
    id: 'M6',
    status: 'upcoming',
    title: { en: 'Interactive Ebook', ko: '인터랙티브 전자책' },
    detail: {
      en: 'Connect interactive spread-based ebook reader inside Archive & Projects.',
      ko: '아카이브 및 프로젝트 섹션과 인터랙티브 전자책 뷰어 연결.'
    }
  },
  {
    id: 'M7',
    status: 'upcoming',
    title: { en: 'Final Integration & Launch', ko: '최종 통합 및 공개 배포' },
    detail: {
      en: 'Replace all placeholders, optimize media, and verify public Netlify release.',
      ko: '모든 플레이스홀더 교체, 미디어 최적화 및 Netlify 최종 검증.'
    }
  }
];

export const portfolioProjects = [
  {
    id: 'proj-data-foundation',
    category: 'data',
    milestone: 'M2 / M3 Slot',
    year: 'M1 Template',
    artVariant: 'chart',
    title: {
      en: '[Placeholder] Quantitative Dataset Exploratory Study',
      ko: '[플레이스홀더] 정량 데이터셋 탐색적 분석 스터디'
    },
    summary: {
      en: 'Structured slot prepared for M2 dataset selection and M3 statistical analysis outputs without fabricated metrics.',
      ko: 'M2 데이터셋 선정 및 M3 통계 분석 산출물을 배치하기 위한 구조화 슬롯입니다(가상 수치 미포함).'
    },
    overview: {
      en: 'This project slot reserves space for the upcoming M2–M3 analytical pipeline: raw dataset auditing, preprocessing documentation, exploratory charts, and interpretable executive takeaways.',
      ko: '이 프로젝트 슬롯은 다가오는 M2–M3 분석 파이프라인(원천 데이터 점검, 전처리 문서화, 탐색적 시각화, 해석 가능한 핵심 요약)을 수용하기 위해 설계되었습니다.'
    },
    pipeline: {
      en: 'M2 Dataset Schema → Python/R Cleaning → Reproducible Charts → M3 PDF Report',
      ko: 'M2 데이터 스키마 → Python/R 전처리 → 재현 가능한 차트 → M3 PDF 보고서'
    },
    deliverables: {
      en: ['Cleaned dataset metadata (.csv)', 'Methodology & limitation notes', 'Publication-ready figures'],
      ko: ['정제된 데이터셋 메타데이터 (.csv)', '방법론 및 한계점 노트', '보고서용 시각화 도판']
    }
  },
  {
    id: 'proj-academic-brief',
    category: 'academic',
    milestone: 'M3 Slot',
    year: 'M1 Template',
    artVariant: 'editorial',
    title: {
      en: '[Placeholder] Academic Research Seminar Monograph',
      ko: '[플레이스홀더] 학술 세미나 연구 모노그래프'
    },
    summary: {
      en: 'Editorial case-study layout for presenting coursework, literature synthesis, and verifiable academic methodology.',
      ko: '교과 연구, 문헌 고찰, 검증 가능한 학술 방법론을 에디토리얼 형식으로 정리하기 위한 템플릿입니다.'
    },
    overview: {
      en: 'Designed for faculty and peer review. Emphasizes clear problem framing, transparent citations, and downloadable companion briefs in the Archive section.',
      ko: '교수님과 동료의 검토를 고려하여 문제 정의, 투명한 출처 표기, 아카이브 연계 다운로드 구조를 중심으로 설계했습니다.'
    },
    pipeline: {
      en: 'Literature Review → Hypothesis Framing → Empirical Evaluation → Archive Release',
      ko: '문헌 조사 → 연구 질문 도출 → 실증 평가 → 아카이브 공개'
    },
    deliverables: {
      en: ['Structured research brief (.md / .pdf)', 'Citation & appendix index', 'Slide summary placeholder'],
      ko: ['구조화된 연구 브리프 (.md / .pdf)', '참고문헌 및 부록 색인', '발표 요약 슬라이드 슬롯']
    }
  },
  {
    id: 'proj-visual-system',
    category: 'visual',
    milestone: 'M4 Slot',
    year: 'M1 Template',
    artVariant: 'prism',
    title: {
      en: '[Placeholder] Generative Visual Identity & Plate Series',
      ko: '[플레이스홀더] 생성형 비주얼 아이덴티티 & 도판 시리즈'
    },
    summary: {
      en: 'Modular gallery-linked project reserved for M4 generated visual assets, typography pairing, and art direction.',
      ko: 'M4 생성형 시각 자산, 타이포그래피 조합, 아트 디렉션 결과를 연결할 갤러리 연계 프로젝트입니다.'
    },
    overview: {
      en: 'Provides a consistent editorial presentation frame for prompt iterations, color palette calibration (deep navy, crisp white, cyan accents), and high-resolution visual plates.',
      ko: '프롬프트 반복 과정, 컬러 팔레트 보정(딥 네이비, 화이트, 시안 포인트), 고해상도 비주얼 플레이트를 일관된 프레임으로 제시합니다.'
    },
    pipeline: {
      en: 'Concept Brief → Prompt & Seed Log → Color Grading → Gallery Integration',
      ko: '콘셉트 브리프 → 프롬프트/시드 기록 → 색보정 → 갤러리 통합'
    },
    deliverables: {
      en: ['Curated 4-plate visual series', 'Prompt & model provenance log', 'Web-optimized WebP/PNG assets'],
      ko: ['엄선된 4종 비주얼 플레이트', '프롬프트 및 모델 출처 로그', '웹 최적화 이미지 자산']
    }
  },
  {
    id: 'proj-interactive-ebook',
    category: 'ebook',
    milestone: 'M6 Slot',
    year: 'M1 Template',
    artVariant: 'book',
    title: {
      en: '[Placeholder] Interactive Research Ebook Edition',
      ko: '[플레이스홀더] 인터랙티브 연구 전자책 에디션'
    },
    summary: {
      en: 'Dedicated integration anchor for the M6 interactive ebook combining narrative spreads, charts, and ambient audio.',
      ko: '서사형 펼침 페이지, 분석 차트, 배경 오디오를 결합한 M6 인터랙티브 전자책 연동을 위한 전용 앵커입니다.'
    },
    overview: {
      en: 'Prepared so the future M6 interactive ebook can be embedded or launched cleanly from the portfolio without breaking navigation, theme state, or audio controls.',
      ko: '향후 M6 인터랙티브 전자책이 전체 내비게이션, 테마, 사운드 제어와 충돌 없이 자연스럽게 연결되도록 사전 설계되었습니다.'
    },
    pipeline: {
      en: 'M3 Findings + M4 Plates + M5 Motion → M6 Interactive Reader → M7 Public URL',
      ko: 'M3 분석 결과 + M4 도판 + M5 모션 → M6 인터랙티브 리더 → M7 공개 URL'
    },
    deliverables: {
      en: ['Interactive spread reader link', 'Structured chapter JSON schema', 'Companion audio & figure bundle'],
      ko: ['인터랙티브 리더 실행 링크', '챕터별 구조화 JSON 스키마', '연계 오디오 및 도판 번들']
    }
  }
];

export const researchItems = [
  {
    id: 'res-m2-topic',
    milestone: 'M2 Target',
    title: {
      en: '[Placeholder] Primary Dataset & Topic Definition',
      ko: '[플레이스홀더] 핵심 데이터셋 및 연구 주제 정의'
    },
    question: {
      en: 'To be finalized in M2: Clear empirical question grounded in a verified open dataset.',
      ko: 'M2 단계에서 확정 예정: 검증된 공개 데이터셋에 기반한 실증 연구 질문.'
    },
    dataset: {
      en: 'Candidate public / academic repository (schema & license verified in M2)',
      ko: '공공·학술 데이터 저장소 후보군 (M2에서 스키마 및 라이선스 검증)'
    },
    methodology: {
      en: 'Descriptive profiling, segmentation, and transparent validation checks.',
      ko: '기술통계 프로파일링, 집단별 비교 분석, 투명한 데이터 검증 절차.'
    },
    status: {
      en: 'Awaiting M2 Selection',
      ko: 'M2 주제 선정 대기'
    }
  },
  {
    id: 'res-m3-report',
    milestone: 'M3 Target',
    title: {
      en: '[Placeholder] Analytical Report & Policy/Design Implications',
      ko: '[플레이스홀더] 심층 분석 보고서 및 시사점'
    },
    question: {
      en: 'To be answered in M3: What measurable patterns and practical implications emerge from validated evidence?',
      ko: 'M3 단계에서 도출 예정: 검증된 근거로부터 확인되는 유의미한 패턴과 실질적 시사점은 무엇인가?'
    },
    dataset: {
      en: 'Processed analytical dataset linked to reproducible notebook / script.',
      ko: '재현 가능한 분석 스크립트와 연결된 전처리 완료 데이터셋.'
    },
    methodology: {
      en: 'Statistical modeling, sensitivity checks, and high-clarity visual communication.',
      ko: '통계적 모델링, 민감도 점검, 명료한 시각화 커뮤니케이션.'
    },
    status: {
      en: 'Awaiting M3 Execution',
      ko: 'M3 분석 수행 대기'
    }
  }
];

export const motionItems = [
  {
    id: 'motion-1',
    milestone: 'M5 Slot 01',
    title: {
      en: '[Placeholder] Kinetic Title & Thesis Opener',
      ko: '[플레이스홀더] 키네틱 타이틀 및 연구 오프닝'
    },
    description: {
      en: 'Minimalist typographic rhythm introducing the core research theme in clean high-contrast frames.',
      ko: '절제된 타이포그래피 리듬으로 핵심 연구 주제를 고대비 프레임 속에 소개하는 인트로 시퀀스.'
    },
    duration: '00:15 (Target)',
    ratio: '16:9',
    pipeline: 'M5 Motion Study'
  },
  {
    id: 'motion-2',
    milestone: 'M5 Slot 02',
    title: {
      en: '[Placeholder] Data Storytelling Motion Reel',
      ko: '[플레이스홀더] 데이터 스토리텔링 모션 릴'
    },
    description: {
      en: 'Animated progression translating static M3 charts into paced visual explanations.',
      ko: '정적인 M3 분석 차트를 호흡감 있는 시각적 해설로 전환하는 데이터 모션 시퀀스.'
    },
    duration: '00:30 (Target)',
    ratio: '16:9',
    pipeline: 'M5 Motion Study'
  },
  {
    id: 'motion-3',
    milestone: 'M5 Slot 03',
    title: {
      en: '[Placeholder] Interactive UI Micro-Motion Spec',
      ko: '[플레이스홀더] 인터랙티브 UI 마이크로 모션 스펙'
    },
    description: {
      en: 'Easing curves, page-turn timing, and calm state transitions supporting the M6 interactive ebook.',
      ko: 'M6 인터랙티브 전자책을 뒷받침하는 이징 커브, 페이지 전환 타이밍, 상태 전이 설계.'
    },
    duration: 'Loop / Spec',
    ratio: '4:3',
    pipeline: 'M5 → M6 System'
  }
];

export const galleryItems = [
  {
    id: 'gal-1',
    variant: 'horizon',
    milestone: 'M4 Plate 01',
    title: {
      en: '[Placeholder] Architectural Light & Data Horizon',
      ko: '[플레이스홀더] 건축적 빛과 데이터의 지평선'
    },
    direction: {
      en: 'Minimalist navy & ice-cyan atmospheric plate reserved for M4 hero visual.',
      ko: 'M4 대표 비주얼용 미니멀 네이비 & 아이스 시안 분위기의 에디토리얼 플레이트.'
    }
  },
  {
    id: 'gal-2',
    variant: 'prism',
    milestone: 'M4 Plate 02',
    title: {
      en: '[Placeholder] Editorial Geometry & Refraction Study',
      ko: '[플레이스홀더] 에디토리얼 기하학과 굴절 스터디'
    },
    direction: {
      en: 'Clean glassmorphic refraction composition for conceptual research chapters.',
      ko: '연구 챕터 도입부에 활용할 유리 질감과 기하학적 굴절 구도 스터디.'
    }
  },
  {
    id: 'gal-3',
    variant: 'chart',
    milestone: 'M4 Plate 03',
    title: {
      en: '[Placeholder] Quantitative Rhythm Abstraction',
      ko: '[플레이스홀더] 정량적 리듬의 추상 시각화'
    },
    direction: {
      en: 'Visual metaphor bridging empirical data distributions and editorial print aesthetics.',
      ko: '실증 데이터 분포와 인쇄 에디토리얼 미학을 연결하는 추상적 시각 메타포.'
    }
  },
  {
    id: 'gal-4',
    variant: 'orbit',
    milestone: 'M4 Plate 04',
    title: {
      en: '[Placeholder] Systems & Signal Orbit',
      ko: '[플레이스홀더] 시스템과 시그널 궤도'
    },
    direction: {
      en: 'Vector & generative asset pairing reserved for cover art of the M6 ebook.',
      ko: 'M6 전자책 표지 및 챕터 구분에 활용할 벡터·생성 자산 페어링 슬롯.'
    }
  }
];

export const archiveFiles = [
  {
    id: 'arc-overview',
    available: true,
    format: 'MD',
    size: '1 KB',
    href: '/downloads/m1-portfolio-overview.md',
    filename: 'm1-portfolio-overview.md',
    milestone: 'M1',
    title: {
      en: 'M1 Portfolio Foundation Overview',
      ko: 'M1 포트폴리오 기반 구조 요약서'
    },
    description: {
      en: 'Starter specification outlining the M1–M7 integration structure.',
      ko: 'M1–M7 통합 구조를 정리한 시작용 마크다운 요약 파일입니다.'
    }
  },
  {
    id: 'arc-dataset-csv',
    available: true,
    format: 'CSV',
    size: '1 KB',
    href: '/downloads/m2-dataset-proposal-template.csv',
    filename: 'm2-dataset-proposal-template.csv',
    milestone: 'M2 Template',
    title: {
      en: 'M2 Dataset Metadata Proposal Template',
      ko: 'M2 데이터셋 메타데이터 제안서 템플릿'
    },
    description: {
      en: 'Clean CSV schema template to record dataset source, license, and scope in M2.',
      ko: 'M2 단계에서 데이터 출처, 라이선스, 범위를 기록하기 위한 CSV 템플릿입니다.'
    }
  },
  {
    id: 'arc-research-md',
    available: true,
    format: 'MD',
    size: '1 KB',
    href: '/downloads/m3-research-brief-template.md',
    filename: 'm3-research-brief-template.md',
    milestone: 'M3 Template',
    title: {
      en: 'M3 Research Brief Template',
      ko: 'M3 연구 브리프 작성 템플릿'
    },
    description: {
      en: 'Structured template ready to populate with verified M3 analysis results.',
      ko: 'M3 단계의 검증된 분석 결과를 채워 넣기 위한 연구 브리프 템플릿입니다.'
    }
  },
  {
    id: 'arc-final-pdf',
    available: false,
    format: 'PDF',
    size: 'TBD',
    href: null,
    filename: null,
    milestone: 'M3 / M7 Reserved',
    title: {
      en: '[Reserved] Full Academic Research Report (PDF)',
      ko: '[연동 예정] 최종 학술 연구 보고서 (PDF)'
    },
    description: {
      en: 'Slot reserved for the compiled M3 analytical report PDF upon completion.',
      ko: 'M3 데이터 분석 완료 후 컴파일된 PDF 보고서가 배치될 전용 슬롯입니다.'
    }
  }
];
