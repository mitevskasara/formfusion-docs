import THEMES, { ThemeName } from '@/core/theme';

export const THEME_STORAGE_KEY = 'formfusion-theme';

const toKebab = (key: string) =>
    key.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`);

const toDeclarations = (theme: Record<string, string>) =>
    Object.entries(theme)
        .map(([key, value]) => `--${toKebab(key)}:${value};`)
        .join('');

export const themeStylesheet =
    `:root{color-scheme:light;${toDeclarations(THEMES.light)}}` +
    `:root[data-theme='dark']{color-scheme:dark;${toDeclarations(
        THEMES.dark
    )}}`;

// Runs before first paint so the stored or OS-preferred theme never flashes.
export const themeInitScript = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.dataset.theme=t;}catch(e){}})();`;

export const isThemeName = (value: unknown): value is ThemeName =>
    value === 'light' || value === 'dark';
