import Head from 'next/head';
import Typography from '@/components/Typography';

import Header from '@/components/Header';
import LPFooter from '@/components/LPFooter';
import ShowcaseCard from '@/components/ShowcaseCard';
import Pagination from '@/components/Pagination';

import EXAMPLES, { getExampleBySlug } from '@/data/showcaseExamples';
import META_DATA, { SITE_URL } from '@/constants/metaData';

import classes from './examplesGallery.module.scss';

export interface GalleryItem {
    slug: string;
    code: string;
}

export interface ExamplesGalleryProps {
    page: number;
    pageCount: number;
    items: GalleryItem[];
}

export const galleryHref = (page: number) =>
    page === 1 ? '/examples' : `/examples/page/${page}`;

const ExamplesGallery = ({ page, pageCount, items }: ExamplesGalleryProps) => {
    const title =
        page === 1
            ? 'FormFusion examples: ready-to-use forms built in React'
            : `FormFusion examples, page ${page} of ${pageCount}`;
    const description = `${EXAMPLES.length} ready-to-use React forms built with FormFusion: sign up, checkout, payments, bookings, surveys and more, with built-in validation, input masks and accessible error messages.`;
    const url = `${SITE_URL}${galleryHref(page)}`;

    return (
        <>
            <Head>
                <title>{title}</title>
                <meta name="description" content={description} />
                <link rel="canonical" href={url} />
                <meta property="og:url" content={url} />
                <meta property="og:type" content="website" />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:image" content={META_DATA.image} />
                <meta name="keywords" content={META_DATA.keywords} />
                {page > 1 && (
                    <link
                        rel="prev"
                        href={`${SITE_URL}${galleryHref(page - 1)}`}
                    />
                )}
                {page < pageCount && (
                    <link
                        rel="next"
                        href={`${SITE_URL}${galleryHref(page + 1)}`}
                    />
                )}
            </Head>
            <Header showMenu={false} />
            <main className={classes.container}>
                <div className={classes.header}>
                    <Typography variant="heading3" htmlElement="h1">
                        Examples
                    </Typography>
                    <Typography variant="body1">
                        A gallery of common forms built with FormFusion. Open
                        any card for the full, interactive version, or download
                        the isolated source to drop straight into your own
                        project.
                    </Typography>
                </div>
                <div className={classes.grid}>
                    {items.map(({ slug, code }) => {
                        const example = getExampleBySlug(slug);
                        return example ? (
                            <ShowcaseCard
                                key={slug}
                                example={example}
                                code={code}
                            />
                        ) : null;
                    })}
                </div>
                {pageCount > 1 && (
                    <div className={classes.pagination}>
                        <Typography variant="body2" margin={false}>
                            Page {page} of {pageCount}
                        </Typography>
                        <Pagination
                            label="Examples pages"
                            pages={Array.from(
                                { length: pageCount },
                                (_, i) => i + 1
                            )}
                            activePage={page}
                            boundary={pageCount}
                            getHref={galleryHref}
                        />
                    </div>
                )}
            </main>
            <LPFooter />
        </>
    );
};

export default ExamplesGallery;
