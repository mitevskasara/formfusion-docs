import { useState } from 'react';
import type { AppProps } from 'next/app';
import { Inter, Space_Grotesk } from 'next/font/google';
import ThemeProvider from 'corelabui/ThemeProvider';

import THEMES from '@/core/theme';
import Storage from '@/utils/storage';

import '../../public/assets/fonts/style.css';
import '../core/styles/globals.css';
import '../core/styles/prism.css';
import 'formfusion/style.css';

const font = Inter({
    weight: ['300', '400', '500', '600', '700'],
    subsets: ['latin'],
    variable: '--font-body'
});
const displayFont = Space_Grotesk({
    weight: ['500', '600', '700'],
    subsets: ['latin'],
    variable: '--font-display'
});

// Theme switching is temporarily disabled (see Header) while the light
// theme is reworked to match the new header style, so this always starts
// and stays on dark.
export default function MyApp({ Component, pageProps }: AppProps) {
    const [custom, setTheme] = useState<string>('dark');

    const applyTheme = (theme: string) => {
        Storage.set('CUI_theme', theme);
        setTheme(theme);
    };

    return (
        <ThemeProvider theme={THEMES[custom] ?? THEMES.standard}>
            <main
                className={`${font.className} ${font.variable} ${displayFont.variable}`}>
                <Component
                    {...pageProps}
                    theme={custom}
                    setTheme={applyTheme}
                />
            </main>
        </ThemeProvider>
    );
}
