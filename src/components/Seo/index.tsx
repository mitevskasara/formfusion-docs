import { serializeJsonLd } from '@/utils/jsonLd';
import Head from 'next/head';
import META_DATA, { SITE_NAME, SITE_URL } from '@/constants/metaData';

export type SeoProps = {
    title: string;
    description: string;
    /** Path from the site root, e.g. `/docs/api/form`. Builds the canonical and og:url. */
    path: string;
    image?: string;
    keywords?: string;
    type?: 'website' | 'article';
    noindex?: boolean;
    jsonLd?: Record<string, unknown>;
};

/** Every page's title, description, canonical URL and social preview tags. */
const Seo = ({
    title,
    description,
    path,
    image = META_DATA.image,
    keywords = META_DATA.keywords,
    type = 'website',
    noindex = false,
    jsonLd
}: SeoProps) => {
    const url = path === '/' ? SITE_URL : `${SITE_URL}${path}`;
    const imageUrl = image.startsWith('http') ? image : `${SITE_URL}${image}`;

    return (
        <Head>
            <title>{title}</title>
            <meta name="description" content={description} />
            <meta name="keywords" content={keywords} />
            {noindex && <meta name="robots" content="noindex, follow" />}
            {!noindex && <link rel="canonical" href={url} />}
            <meta property="og:site_name" content={SITE_NAME} />
            <meta property="og:url" content={url} />
            <meta property="og:type" content={type} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={imageUrl} />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={imageUrl} />
            {jsonLd && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: serializeJsonLd(jsonLd)
                    }}
                />
            )}
        </Head>
    );
};

export default Seo;
