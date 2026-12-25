import { ReactNode } from 'react';
import NextLink from 'next/link';

import classes from './pagination.module.scss';

interface PaginationBaseProps {
    pages: number[];
    activePage?: number;
    boundary?: number;
    label?: string;
}

interface ButtonPaginationProps extends PaginationBaseProps {
    onChange: (activePage: number) => void;
    getHref?: never;
}

interface LinkPaginationProps extends PaginationBaseProps {
    getHref: (page: number) => string;
    onChange?: never;
}

type PaginationProps = ButtonPaginationProps | LinkPaginationProps;

const paginateArray = (
    pages: number[],
    activePage: number,
    boundary: number
) => {
    if (pages.length <= boundary) return pages;

    const half = Math.floor(boundary / 2);
    const maxStart = pages.length - boundary;
    const startIndex = Math.min(Math.max(activePage - 1 - half, 0), maxStart);

    return pages.slice(startIndex, startIndex + boundary);
};

const Pagination = ({
    pages,
    activePage = 1,
    boundary = 6,
    label = 'Pagination',
    onChange,
    getHref
}: PaginationProps) => {
    const allowNext = activePage < pages.length;
    const allowPrevious = activePage > 1;

    const control = (
        page: number,
        content: ReactNode,
        className: string,
        props: { 'aria-label'?: string; 'aria-current'?: 'page' } = {},
        enabled = true
    ) => {
        if (!enabled) {
            return (
                <span
                    aria-disabled="true"
                    className={`${className} ${classes.pagination__control_disabled}`}
                    aria-label={props['aria-label']}>
                    {content}
                </span>
            );
        }
        if (getHref) {
            return (
                <NextLink href={getHref(page)} className={className} {...props}>
                    {content}
                </NextLink>
            );
        }
        return (
            <button
                type="button"
                onClick={() => onChange?.(page)}
                className={className}
                {...props}>
                {content}
            </button>
        );
    };

    return (
        <nav className={classes.pagination} aria-label={label}>
            {control(
                activePage - 1,
                null,
                `icon-chevron-left ${classes.pagination__control}`,
                { 'aria-label': 'Previous page' },
                allowPrevious
            )}
            {paginateArray(pages, activePage, boundary).map((page) => (
                <span key={page}>
                    {control(
                        page,
                        page,
                        `${classes.pagination__page} ${
                            activePage === page
                                ? classes.pagination__page_active
                                : ''
                        }`,
                        {
                            'aria-label': `Page ${page}`,
                            'aria-current':
                                activePage === page ? 'page' : undefined
                        }
                    )}
                </span>
            ))}
            {control(
                activePage + 1,
                null,
                `icon-chevron-right ${classes.pagination__control}`,
                { 'aria-label': 'Next page' },
                allowNext
            )}
        </nav>
    );
};

export default Pagination;
