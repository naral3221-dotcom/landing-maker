/**
 * 랜딩 메이커 - 폰트 시스템
 *
 * 다양한 웹폰트를 쉽게 선택하고 사용할 수 있는 공용 폰트 설정입니다.
 *
 * 사용법:
 * 1. globals.css에 원하는 폰트의 CSS import를 추가
 * 2. tailwind.config.ts에서 fontFamily 설정에 폰트 추가
 */

// ============================================
// 한글 폰트 (Korean Fonts)
// ============================================

export const koreanFonts = {
  // Pretendard - 가장 인기 있는 한글 웹폰트, 깔끔하고 현대적
  pretendard: {
    name: 'Pretendard',
    import: "https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css",
    weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
    variable: true,
    family: "'Pretendard'",
    description: '깔끔하고 현대적인 느낌, 가독성 우수',
  },

  // SUIT - 프리미엄 느낌의 한글 폰트
  suit: {
    name: 'SUIT',
    import: "https://cdn.jsdelivr.net/gh/sun-typeface/SUIT/fonts/variable/woff2/SUIT-Variable.css",
    weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
    variable: true,
    family: "'SUIT'",
    description: '프리미엄하고 세련된 느낌',
  },

  // Noto Sans KR - Google에서 제공하는 표준 한글 폰트
  notoSansKr: {
    name: 'Noto Sans KR',
    import: "https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@100;300;400;500;700;900&display=swap",
    weights: [100, 300, 400, 500, 700, 900],
    variable: false,
    family: "'Noto Sans KR'",
    description: '표준적이고 안정적인 한글 폰트',
  },

  // 나눔고딕 - 네이버에서 제공하는 클래식한 한글 폰트
  nanumGothic: {
    name: 'Nanum Gothic',
    import: "https://fonts.googleapis.com/css2?family=Nanum+Gothic:wght@400;700;800&display=swap",
    weights: [400, 700, 800],
    variable: false,
    family: "'Nanum Gothic'",
    description: '친근하고 따뜻한 느낌',
  },

  // 나눔명조 - 세리프 스타일의 한글 폰트
  nanumMyeongjo: {
    name: 'Nanum Myeongjo',
    import: "https://fonts.googleapis.com/css2?family=Nanum+Myeongjo:wght@400;700;800&display=swap",
    weights: [400, 700, 800],
    variable: false,
    family: "'Nanum Myeongjo'",
    description: '전통적이고 격식있는 느낌 (세리프)',
  },

  // 스포카 한 산스 - 스타트업에서 많이 쓰이는 폰트
  spoqaHanSansNeo: {
    name: 'Spoqa Han Sans Neo',
    import: "https://cdn.jsdelivr.net/gh/niceplugin/Spoqa-Han-Sans/Css/SpoqaHanSansNeo.css",
    weights: [100, 300, 400, 500, 700],
    variable: false,
    family: "'Spoqa Han Sans Neo'",
    description: '스타트업/IT 느낌의 깔끔한 폰트',
  },

  // 고운돋움 - 부드럽고 둥근 느낌의 한글 폰트
  gowunDodum: {
    name: 'Gowun Dodum',
    import: "https://fonts.googleapis.com/css2?family=Gowun+Dodum&display=swap",
    weights: [400],
    variable: false,
    family: "'Gowun Dodum'",
    description: '부드럽고 친근한 느낌',
  },

  // IBM Plex Sans KR - IBM에서 만든 한글 폰트
  ibmPlexSansKr: {
    name: 'IBM Plex Sans KR',
    import: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@100;200;300;400;500;600;700&display=swap",
    weights: [100, 200, 300, 400, 500, 600, 700],
    variable: false,
    family: "'IBM Plex Sans KR'",
    description: '기술적이고 전문적인 느낌',
  },

  // 마루부리 - 세리프 스타일의 현대적 한글 폰트
  maruburi: {
    name: 'MaruBuri',
    import: "https://cdn.jsdelivr.net/gh/niceplugin/maruburi/Css/MaruBuri.css",
    weights: [200, 300, 400, 600, 700],
    variable: false,
    family: "'MaruBuri'",
    description: '현대적이면서 격식있는 세리프 폰트',
  },

  // 본고딕 (Source Han Sans KR)
  sourceHanSansKr: {
    name: 'Source Han Sans KR',
    import: "https://cdn.jsdelivr.net/gh/niceplugin/source-han-sans/Css/Source-Han-Sans-KR-VF.css",
    weights: [200, 300, 400, 500, 700, 900],
    variable: true,
    family: "'Source Han Sans KR'",
    description: 'Adobe에서 만든 프리미엄 한글 폰트',
  },
} as const;

// ============================================
// 영문 폰트 (English Fonts)
// ============================================

export const englishFonts = {
  // Poppins - 모던하고 기하학적인 산세리프
  poppins: {
    name: 'Poppins',
    import: "https://fonts.googleapis.com/css2?family=Poppins:wght@100;200;300;400;500;600;700;800;900&display=swap",
    weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
    variable: false,
    family: "'Poppins'",
    description: '모던하고 둥근 기하학적 느낌',
  },

  // Inter - 웹에 최적화된 인기 폰트
  inter: {
    name: 'Inter',
    import: "https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap",
    weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
    variable: true,
    family: "'Inter'",
    description: '웹에 최적화된 현대적 폰트, 가독성 최고',
  },

  // Montserrat - 세련되고 우아한 산세리프
  montserrat: {
    name: 'Montserrat',
    import: "https://fonts.googleapis.com/css2?family=Montserrat:wght@100;200;300;400;500;600;700;800;900&display=swap",
    weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
    variable: false,
    family: "'Montserrat'",
    description: '세련되고 우아한 느낌, 제목에 적합',
  },

  // Roboto - Google의 기본 폰트
  roboto: {
    name: 'Roboto',
    import: "https://fonts.googleapis.com/css2?family=Roboto:wght@100;300;400;500;700;900&display=swap",
    weights: [100, 300, 400, 500, 700, 900],
    variable: false,
    family: "'Roboto'",
    description: 'Google의 표준 폰트, 깔끔하고 현대적',
  },

  // Open Sans - 가독성이 좋은 클래식 웹폰트
  openSans: {
    name: 'Open Sans',
    import: "https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600;700;800&display=swap",
    weights: [300, 400, 500, 600, 700, 800],
    variable: false,
    family: "'Open Sans'",
    description: '클래식하고 가독성 좋은 폰트',
  },

  // Lato - 따뜻하고 친근한 산세리프
  lato: {
    name: 'Lato',
    import: "https://fonts.googleapis.com/css2?family=Lato:wght@100;300;400;700;900&display=swap",
    weights: [100, 300, 400, 700, 900],
    variable: false,
    family: "'Lato'",
    description: '따뜻하고 친근한 느낌',
  },

  // Raleway - 우아하고 고급스러운 느낌
  raleway: {
    name: 'Raleway',
    import: "https://fonts.googleapis.com/css2?family=Raleway:wght@100;200;300;400;500;600;700;800;900&display=swap",
    weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
    variable: false,
    family: "'Raleway'",
    description: '우아하고 고급스러운 느낌',
  },

  // Oswald - 강렬하고 임팩트 있는 제목용
  oswald: {
    name: 'Oswald',
    import: "https://fonts.googleapis.com/css2?family=Oswald:wght@200;300;400;500;600;700&display=swap",
    weights: [200, 300, 400, 500, 600, 700],
    variable: false,
    family: "'Oswald'",
    description: '강렬하고 임팩트 있는 제목용',
  },

  // Playfair Display - 클래식한 세리프
  playfairDisplay: {
    name: 'Playfair Display',
    import: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&display=swap",
    weights: [400, 500, 600, 700, 800, 900],
    variable: false,
    family: "'Playfair Display'",
    description: '클래식하고 럭셔리한 세리프',
  },

  // DM Sans - 모던하고 깔끔한 산세리프
  dmSans: {
    name: 'DM Sans',
    import: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@100;200;300;400;500;600;700;800;900&display=swap",
    weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
    variable: false,
    family: "'DM Sans'",
    description: '깔끔하고 모던한 SaaS 느낌',
  },

  // Space Grotesk - 테크/스타트업 느낌
  spaceGrotesk: {
    name: 'Space Grotesk',
    import: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap",
    weights: [300, 400, 500, 600, 700],
    variable: false,
    family: "'Space Grotesk'",
    description: '테크/스타트업 느낌의 독특한 폰트',
  },

  // Plus Jakarta Sans - 트렌디하고 현대적
  plusJakartaSans: {
    name: 'Plus Jakarta Sans',
    import: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@200;300;400;500;600;700;800&display=swap",
    weights: [200, 300, 400, 500, 600, 700, 800],
    variable: false,
    family: "'Plus Jakarta Sans'",
    description: '트렌디하고 현대적인 느낌',
  },
} as const;

// ============================================
// 추천 폰트 조합 (Recommended Combinations)
// ============================================

export const fontCombinations = {
  // 프리미엄/럭셔리 느낌
  premium: {
    heading: englishFonts.playfairDisplay,
    body: koreanFonts.pretendard,
    description: '럭셔리하고 고급스러운 브랜드에 적합',
  },

  // 모던/스타트업 느낌
  modern: {
    heading: englishFonts.poppins,
    body: koreanFonts.suit,
    description: '현대적이고 세련된 스타트업 느낌',
  },

  // 깔끔/미니멀 느낌
  minimal: {
    heading: englishFonts.inter,
    body: koreanFonts.pretendard,
    description: '깔끔하고 미니멀한 디자인에 적합',
  },

  // 테크/IT 느낌
  tech: {
    heading: englishFonts.spaceGrotesk,
    body: koreanFonts.spoqaHanSansNeo,
    description: '기술 기업/SaaS 서비스에 적합',
  },

  // 친근/따뜻한 느낌
  friendly: {
    heading: englishFonts.dmSans,
    body: koreanFonts.gowunDodum,
    description: '친근하고 따뜻한 브랜드에 적합',
  },

  // 전문적/기업 느낌
  corporate: {
    heading: englishFonts.montserrat,
    body: koreanFonts.notoSansKr,
    description: '전문적이고 신뢰감 있는 기업 이미지',
  },

  // 전통적/격식 느낌
  traditional: {
    heading: koreanFonts.nanumMyeongjo,
    body: koreanFonts.nanumMyeongjo,
    description: '전통적이고 격식있는 콘텐츠에 적합',
  },

  // 트렌디/젊은 느낌
  trendy: {
    heading: englishFonts.plusJakartaSans,
    body: koreanFonts.pretendard,
    description: '젊고 트렌디한 브랜드에 적합',
  },
} as const;

// ============================================
// 헬퍼 함수들
// ============================================

export type KoreanFontKey = keyof typeof koreanFonts;
export type EnglishFontKey = keyof typeof englishFonts;
export type FontCombinationKey = keyof typeof fontCombinations;

/**
 * CSS import 문자열 생성
 */
export function generateCssImports(fonts: { korean?: KoreanFontKey[]; english?: EnglishFontKey[] }): string {
  const imports: string[] = [];

  if (fonts.korean) {
    fonts.korean.forEach(key => {
      imports.push(`@import url('${koreanFonts[key].import}');`);
    });
  }

  if (fonts.english) {
    fonts.english.forEach(key => {
      imports.push(`@import url('${englishFonts[key].import}');`);
    });
  }

  return imports.join('\n');
}

/**
 * Tailwind fontFamily 설정 생성
 */
export function generateTailwindFontFamily(config: {
  heading: KoreanFontKey | EnglishFontKey;
  body: KoreanFontKey | EnglishFontKey;
}): { heading: string[]; body: string[] } {
  const getFont = (key: string) => {
    if (key in koreanFonts) {
      return koreanFonts[key as KoreanFontKey];
    }
    return englishFonts[key as EnglishFontKey];
  };

  const headingFont = getFont(config.heading);
  const bodyFont = getFont(config.body);

  return {
    heading: [headingFont.family, 'sans-serif'],
    body: [bodyFont.family, '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
  };
}

/**
 * 모든 폰트 목록 출력 (디버깅/선택용)
 */
export function listAllFonts(): void {
  console.log('\n📝 한글 폰트 목록:');
  Object.entries(koreanFonts).forEach(([key, font]) => {
    console.log(`  - ${key}: ${font.name} - ${font.description}`);
  });

  console.log('\n📝 영문 폰트 목록:');
  Object.entries(englishFonts).forEach(([key, font]) => {
    console.log(`  - ${key}: ${font.name} - ${font.description}`);
  });

  console.log('\n🎨 추천 조합:');
  Object.entries(fontCombinations).forEach(([key, combo]) => {
    console.log(`  - ${key}: ${combo.heading.name} + ${combo.body.name} - ${combo.description}`);
  });
}
