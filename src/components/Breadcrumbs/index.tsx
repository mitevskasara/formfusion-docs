import { serializeJsonLd } from '@/utils/jsonLd';
import React, { ReactNode } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import pathLabels from '@/constants/path-labels';
import { SITE_URL } from '@/constants/metaData';
import styles from './breadcrumbs.module.scss';

const SECTION_LANDING_PAGES: Record<string, string> = {
    '/docs/api': '/docs/api/form',
    '/docs/integrations': '/docs/integrations/mui',
    '/docs/v1/api': '/docs/v1/api/form',
    '/docs/v1/integrations': '/docs/v1/integrations/mui'
};

interface BreadcrumbsProps {
    right?: ReactNode;
}

const Breadcrumbs = ({ right }: BreadcrumbsProps) => {
    const router = useRouter();

    const pathWithoutHash = router.asPath.split(/[?#]/)[0];
    const pathParts: string[] = pathWithoutHash.split('/').filter(Boolean);
    const crumbs = pathParts.map((part, index) => {
        const href = '/' + pathParts.slice(0, index + 1).join('/');
        return {
            href: SECTION_LANDING_PAGES[href] ?? href,
            label:
                pathLabels[decodeURIComponent(part)] || decodeURIComponent(part)
        };
    });
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((crumb, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: crumb.label,
            item: `${SITE_URL}${crumb.href}`
        }))
    };

    return (
        <nav aria-label="breadcrumb" className={styles.container}>
            <Head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: serializeJsonLd(jsonLd)
                    }}
                />
            </Head>
            <div className={styles.container__inner}>
                <ul className={styles.container__list}>
                    {crumbs.map(({ href, label }, index) => {
                        const isLast = index === crumbs.length - 1;

                        return (
                            <li
                                key={href}
                                className={styles.container__list__item}>
                                {isLast ? (
                                    <span
                                        className={
                                            styles.container__list__item_active
                                        }>
                                        {label}
                                    </span>
                                ) : (
                                    <Link
                                        href={href}
                                        className={
                                            styles.container__list__item
                                        }>
                                        {label}
                                    </Link>
                                )}
                                {!isLast && (
                                    <span
                                        className={`icon-chevron-right ${styles.container__list__item__separator}`}
                                    />
                                )}
                            </li>
                        );
                    })}
                </ul>
                {right && (
                    <div className={styles.container__right}>{right}</div>
                )}
            </div>
        </nav>
    );
};

export default Breadcrumbs;
