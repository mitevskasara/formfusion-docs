import type { AppProps } from 'next/app';
import Head from 'next/head';
import { Inter, Space_Grotesk } from 'next/font/google';

import { ThemeProvider } from '@/core/ThemeContext';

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

export default function MyApp({ Component, pageProps }: AppProps) {
    return (
        <ThemeProvider>
            <Head>
                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1"
                />
            </Head>
            <div
                className={`${font.className} ${font.variable} ${displayFont.variable}`}>
                <Component {...pageProps} />
            </div>
        </ThemeProvider>
    );
}
