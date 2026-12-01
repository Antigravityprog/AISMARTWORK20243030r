/**
 * Initial M1 File Resource Catalog.
 * Only resources with `visibility === 'public'` are displayed on public portfolio views.
 * Private entries are visible exclusively inside the separated `/admin` preparation view.
 */
export const initialResources = [
  {
    id: 'arc-overview',
    title: {
      en: 'M1 Portfolio Foundation Overview',
      ko: 'M1 포트폴리오 기반 구조 요약서'
    },
    filename: 'm1-portfolio-overview.md',
    extension: 'md',
    mimeType: 'text/markdown',
    sizeBytes: 632,
    sizeLabel: '1 KB',
    description: {
      en: 'Starter markdown specification outlining the M1–M7 integration structure and module plan.',
      ko: 'M1–M7 통합 구조와 모듈 계획을 정리한 시작용 마크다운 요약 파일입니다.'
    },
    updatedAt: '2026-12-01',
    folder: 'documentation/m1',
    category: 'Documentation',
    milestone: 'M1',
    projectIds: ['proj-academic-brief'],
    visibility: 'public',
    available: true,
    url: '/downloads/m1-portfolio-overview.md',
    sourceType: 'static'
  },
  {
    id: 'arc-dataset-csv',
    title: {
      en: 'M2 Dataset Metadata Proposal Template',
      ko: 'M2 데이터셋 메타데이터 제안서 템플릿'
    },
    filename: 'm2-dataset-proposal-template.csv',
    extension: 'csv',
    mimeType: 'text/csv',
    sizeBytes: 315,
    sizeLabel: '1 KB',
    description: {
      en: 'Clean CSV schema template to record dataset source, license status, and scope in M2.',
      ko: 'M2 단계에서 데이터 출처, 라이선스 상태, 범위를 기록하기 위한 CSV 템플릿입니다.'
    },
    updatedAt: '2026-12-01',
    folder: 'datasets/templates',
    category: 'Data Analysis',
    milestone: 'M2 Template',
    projectIds: ['proj-data-foundation'],
    visibility: 'public',
    available: true,
    url: '/downloads/m2-dataset-proposal-template.csv',
    sourceType: 'static'
  },
  {
    id: 'arc-research-md',
    title: {
      en: 'M3 Research Brief Template',
      ko: 'M3 연구 브리프 작성 템플릿'
    },
    filename: 'm3-research-brief-template.md',
    extension: 'md',
    mimeType: 'text/markdown',
    sizeBytes: 428,
    sizeLabel: '1 KB',
    description: {
      en: 'Structured markdown brief ready to populate with verified M3 analysis methodology and results.',
      ko: 'M3 단계의 검증된 분석 방법론과 결과를 채워 넣기 위한 연구 브리프 템플릿입니다.'
    },
    updatedAt: '2026-12-01',
    folder: 'research/templates',
    category: 'Academic',
    milestone: 'M3 Template',
    projectIds: ['proj-academic-brief', 'proj-data-foundation'],
    visibility: 'public',
    available: true,
    url: '/downloads/m3-research-brief-template.md',
    sourceType: 'static'
  },
  {
    id: 'arc-final-pdf',
    title: {
      en: '[Reserved] Full Academic Research Report (PDF)',
      ko: '[연동 예정] 최종 학술 연구 보고서 (PDF)'
    },
    filename: 'm3-academic-research-report-pending.pdf',
    extension: 'pdf',
    mimeType: 'application/pdf',
    sizeBytes: null,
    sizeLabel: null,
    description: {
      en: 'Reserved slot for the compiled M3 analytical report PDF once analysis and verification finish.',
      ko: 'M3 데이터 분석 및 검증 완료 후 컴파일된 PDF 보고서가 배치될 전용 슬롯입니다.'
    },
    updatedAt: null,
    folder: 'research/reports',
    category: 'Academic',
    milestone: 'M3 / M7 Reserved',
    projectIds: ['proj-academic-brief', 'proj-data-foundation'],
    visibility: 'public',
    available: false,
    url: null,
    sourceType: 'reserved'
  },
  {
    id: 'arc-private-draft-notes',
    title: {
      en: '[Private Draft] Working Topic Evaluation Notes',
      ko: '[비공개 초안] 연구 주제 검토 메모'
    },
    filename: 'internal-topic-scratchpad.md',
    extension: 'md',
    mimeType: 'text/markdown',
    sizeBytes: null,
    sizeLabel: null,
    description: {
      en: 'Private admin-only draft entry demonstrating visibility filtering; hidden from all public sections.',
      ko: '공개/비공개 필터링 구조를 확인하기 위한 관리자 전용 비공개 초안 항목입니다(공개 페이지 미노출).'
    },
    updatedAt: '2026-12-01',
    folder: 'private/working-notes',
    category: 'Documentation',
    milestone: 'M2 Prep',
    projectIds: [],
    visibility: 'private',
    available: false,
    url: null,
    sourceType: 'reserved'
  }
];
