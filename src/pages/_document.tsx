import Document, { Html, Head, Main, NextScript } from 'next/document';
import Script from 'next/script';
import { themeInitScript, themeStylesheet } from '@/core/themeCss';
import { SITE_URL } from '@/constants/metaData';

export default class MyDocument extends Document {
    render() {
        return (
            <Html lang="en" style={{ scrollBehavior: 'smooth' }}>
                <Head>
                    {process.env.mode === 'PROD' && (
                        <Script
                            id="google-analytics-script"
                            strategy="afterInteractive"
                            dangerouslySetInnerHTML={{
                                __html: `window.dataLayer = window.dataLayer || [];
                                        function gtag(){dataLayer.push(arguments);}
                                        gtag('js', new Date());
                                        gtag('config', 'G-PNVC81FSRT');`
                            }}
                        />
                    )}
                    <link
                        rel="apple-touch-icon"
                        sizes="180x180"
                        href="/favicon/apple-touch-icon.png"
                    />
                    <link
                        rel="icon"
                        type="image/png"
                        sizes="32x32"
                        href="/favicon/favicon-32x32.png"
                    />
                    <link
                        rel="icon"
                        type="image/png"
                        sizes="16x16"
                        href="/favicon/favicon-16x16.png"
                    />
                    <link rel="manifest" href="/favicon/site.webmanifest" />
                                        <meta
                        name="google-site-verification"
                        content="bC7fHyGZ3NACYkZWFw52i_vdkXgxFyq1S3jkQjMdWcI"
                    />
                    {process.env.mode === 'PROD' && (
                        <Script
                            defer
                            id="google-tag-manager"
                            strategy="afterInteractive"
                            dangerouslySetInnerHTML={{
                                __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-TXL9XRJ3');`
                            }}
                        />
                    )}
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{
                            __html: `{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "FormFusion",
              "item": "${SITE_URL}/docs"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Getting started",
              "item": "${SITE_URL}/docs"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "API",
              "item": "${SITE_URL}/docs/api/form"
            },
            {
              "@type": "ListItem",
              "position": 4,
              "name": "Integrations",
              "item": "${SITE_URL}/docs/integrations/mui"
            }
          ]
        }`
                        }}
                    />
                    <style
                        id="theme-vars"
                        dangerouslySetInnerHTML={{ __html: themeStylesheet }}
                    />
                    <script
                        id="theme-init"
                        dangerouslySetInnerHTML={{ __html: themeInitScript }}
                    />
                </Head>
                <body style={{ margin: 0 }}>
                    {process.env.mode === 'PROD' && (
                        <noscript>
                            <iframe
                                src="https://www.googletagmanager.com/ns.html?id=GTM-TXL9XRJ3"
                                height="0"
                                width="0"
                                style={{
                                    display: 'none',
                                    visibility: 'hidden'
                                }}></iframe>
                        </noscript>
                    )}
                    <Main />
                    <NextScript />
                    {process.env.mode === 'PROD' && (
                        <script
                            defer
                            id="mouseflow-script"
                            dangerouslySetInnerHTML={{
                                __html: `window._mfq = window._mfq || [];
                            (function() {
                            var mf = document.createElement("script");
                            mf.type = "text/javascript"; mf.defer = true;
                            mf.src = "//cdn.mouseflow.com/projects/f0b9e7ca-03e2-4d9b-a83e-8193b9241bb9.js";
                            document.getElementsByTagName("head")[0].appendChild(mf);
                        })();`
                            }}
                        />
                    )}
                </body>
            </Html>
        );
    }
}
