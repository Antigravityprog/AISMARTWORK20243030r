/**
 * Central site configuration.
 * Replace placeholder identity, links, and optional audio path as you progress through M2-M7.
 */
export const siteConfig = {
  brandMark: 'PORTFOLIO.M1',
  studentPlaceholder: {
    name: {
      en: '[Student Name]',
      ko: '[학생 이름]'
    },
    university: {
      en: '[University & Department Placeholder]',
      ko: '[소속 대학교 및 학과 플레이스홀더]'
    },
    role: {
      en: 'Undergraduate Researcher & Creative Technologist (Placeholder)',
      ko: '학부 연구자 & 크리에이티브 테크놀로지스트 (플레이스홀더)'
    },
    email: 'student.placeholder@university.edu',
    location: {
      en: 'Seoul / Chuncheon, South Korea (Placeholder)',
      ko: '대한민국 (지역 플레이스홀더)'
    }
  },
  // Set to e.g. '/audio/ambient-theme.mp3' when you add an audio file in public/audio/.
  // Leave null to use the built-in lightweight Web Audio ambient synthesizer.
  backgroundAudioSrc: null,
  sections: [
    'home',
    'about',
    'projects',
    'research',
    'motion',
    'gallery',
    'archive',
    'contact'
  ],
  links: {
    github: {
      url: '',
      configured: false,
      label: 'GitHub'
    },
    linkedin: {
      url: '',
      configured: false,
      label: 'LinkedIn'
    },
    scholar: {
      url: '#research',
      configured: true,
      label: 'Research Briefs (#research)'
    }
  }
};
