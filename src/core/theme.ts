const mint = { light: '#0B7A54', lightHover: '#08603F', dark: '#5BE3AE', darkHover: '#86ECC5' };
const violet = { light: '#6B4EE6', dark: '#B4A5FF' };
const coral = { light: '#BC3460', dark: '#FF9AAE' };
const amber = { light: '#975700', dark: '#FFCB70' };
const sky = { light: '#0A6BAA', dark: '#7CCBFF' };
const ink = { 950: '#0D0E1C', 900: '#121427', 850: '#1A1C33', 800: '#212443', 750: '#262946', 700: '#2D3155' };
const paper = { 50: '#FAF8F5', 100: '#F4F1EC', 200: '#E7E2DA' };

// Code surfaces stay dark in both themes so syntax colors read the same everywhere.
const editor = {
    editorBackground: ink[950],
    editorToolbarBackground: ink[900],
    editorBorder: ink[700],
    editorForeground: '#E4E6F5',
    editorComment: '#7A80A8',
    editorNumber: amber.dark,
    editorProperty: sky.dark,
    editorTag: mint.dark,
    editorString: '#8EE6C9',
    editorSelector: violet.dark,
    editorKeyword: violet.dark,
    editorStatement: coral.dark,
    editorVariable: sky.dark,
    editorImportant: coral.dark,
    editorSelection: 'rgba(180, 165, 255, 0.22)',
    editorLineNumbers: '#5A5F85',
    editorLineHighlight: 'rgba(255, 255, 255, 0.05)',
    editorDotClose: '#FF6B81',
    editorDotMinimize: '#FFCB70',
    editorDotExpand: '#5BE3AE'
};

const light = {
    background: paper[50],
    sectionAltBackground: paper[100],
    surface: '#FFFFFF',
    surfaceRaised: '#FFFFFF',
    surfaceMuted: paper[100],
    hover: 'rgba(107, 78, 230, 0.06)',
    borderColor: paper[200],
    title: '#1A1B2E',
    text: '#3C3F5C',
    textSecondary: '#646887',
    textDisabled: '#A3A6BD',
    primary: mint.light,
    primaryHover: mint.lightHover,
    primaryActive: 'rgba(11, 122, 84, 0.12)',
    primaryDisabled: 'rgba(11, 122, 84, 0.3)',
    onPrimary: '#FFFFFF',
    focusRing: 'rgba(11, 122, 84, 0.18)',
    accent1: violet.light,
    accent1Tint: 'rgba(107, 78, 230, 0.1)',
    accent2: coral.light,
    accent2Tint: 'rgba(188, 52, 96, 0.09)',
    accent3: amber.light,
    accent3Tint: 'rgba(204, 128, 0, 0.12)',
    accent4: sky.light,
    accent4Tint: 'rgba(10, 107, 170, 0.09)',
    success: mint.light,
    error: '#C4314B',
    warning: amber.light,
    warningTint: 'rgba(204, 128, 0, 0.12)',
    warningTintHover: 'rgba(204, 128, 0, 0.22)',
    pillText: mint.light,
    pillBackground: 'rgba(11, 122, 84, 0.1)',
    codeBackground: paper[100],
    codeText: '#4A3FA8',
    inputBackground: '#FFFFFF',
    inputPlaceholder: '#8B8EA8',
    headerBackground: 'rgba(250, 248, 245, 0.82)',
    heroBackground: paper[50],
    heroAuroraPrimary: 'rgba(107, 78, 230, 0.22)',
    heroAuroraSecondary: 'rgba(11, 122, 84, 0.18)',
    heroAuroraTertiary: 'rgba(188, 52, 96, 0.16)',
    heroGrid: 'rgba(107, 78, 230, 0.13)',
    heroGlow: 'rgba(107, 78, 230, 0.18)',
    boxShadow:
        'rgba(26, 27, 46, 0.04) 0px 1px 2px, rgba(26, 27, 46, 0.06) 0px 8px 24px',
    boxShadowHover:
        'rgba(26, 27, 46, 0.06) 0px 10px 24px, rgba(26, 27, 46, 0.08) 0px 20px 40px',
    buttonShadow: 'rgba(11, 122, 84, 0.22) 0px 6px 16px',
    buttonGlow: 'rgba(11, 122, 84, 0.3)',
    popShadow: 'rgba(26, 27, 46, 0.18)',
    heroCardShadow:
        'rgba(26, 27, 46, 0.1) 0px 16px 32px 0px, rgba(26, 27, 46, 0.08) 0px 60px 120px 0px',
    heroCardShadowFront:
        'rgba(26, 27, 46, 0.16) 0px 24px 48px 0px, rgba(107, 78, 230, 0.14) 0px 40px 100px 0px',
    scrollBarTrack: paper[100],
    scrollBarThumb: '#CFC9BF',
    ...editor
};

type Theme = typeof light;

const dark: Theme = {
    background: ink[900],
    sectionAltBackground: ink[950],
    surface: ink[850],
    surfaceRaised: ink[800],
    surfaceMuted: ink[750],
    hover: 'rgba(180, 165, 255, 0.08)',
    borderColor: ink[700],
    title: '#F1F2FB',
    text: '#C9CCE4',
    textSecondary: '#9A9FC2',
    textDisabled: '#676C90',
    primary: mint.dark,
    primaryHover: mint.darkHover,
    primaryActive: 'rgba(91, 227, 174, 0.14)',
    primaryDisabled: 'rgba(91, 227, 174, 0.3)',
    onPrimary: '#0B1F17',
    focusRing: 'rgba(91, 227, 174, 0.2)',
    accent1: violet.dark,
    accent1Tint: 'rgba(180, 165, 255, 0.14)',
    accent2: coral.dark,
    accent2Tint: 'rgba(255, 154, 174, 0.13)',
    accent3: amber.dark,
    accent3Tint: 'rgba(255, 203, 112, 0.13)',
    accent4: sky.dark,
    accent4Tint: 'rgba(124, 203, 255, 0.13)',
    success: mint.dark,
    error: '#FF8A9A',
    warning: amber.dark,
    warningTint: 'rgba(255, 203, 112, 0.14)',
    warningTintHover: 'rgba(255, 203, 112, 0.26)',
    pillText: mint.dark,
    pillBackground: 'rgba(91, 227, 174, 0.13)',
    codeBackground: ink[750],
    codeText: '#D6CEFF',
    inputBackground: ink[950],
    inputPlaceholder: '#7A80A8',
    headerBackground: 'rgba(18, 20, 39, 0.78)',
    heroBackground: ink[900],
    heroAuroraPrimary: 'rgba(140, 120, 255, 0.3)',
    heroAuroraSecondary: 'rgba(91, 227, 174, 0.2)',
    heroAuroraTertiary: 'rgba(255, 140, 170, 0.18)',
    heroGrid: 'rgba(180, 165, 255, 0.14)',
    heroGlow: 'rgba(180, 165, 255, 0.4)',
    boxShadow: 'rgba(0, 0, 0, 0.25) 0px 10px 24px',
    boxShadowHover: 'rgba(0, 0, 0, 0.35) 0px 16px 32px',
    buttonShadow: 'rgba(91, 227, 174, 0.18) 0px 6px 18px',
    buttonGlow: 'rgba(91, 227, 174, 0.4)',
    popShadow: 'rgba(4, 5, 14, 0.55)',
    heroCardShadow:
        'rgba(4, 5, 14, 0.5) 0px 16px 32px 0px, rgba(4, 5, 14, 0.35) 0px 60px 120px 0px',
    heroCardShadowFront:
        'rgba(4, 5, 14, 0.6) 0px 24px 48px 0px, rgba(140, 120, 255, 0.18) 0px 0px 64px 0px',
    scrollBarTrack: ink[900],
    scrollBarThumb: ink[700],
    ...editor
};

export type ThemeName = 'light' | 'dark';

const THEMES: Record<ThemeName, Theme> = { light, dark };

export default THEMES;
