import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Typography from '@/components/Typography';
import ShowcaseFrame from '@/components/ShowcaseFrame';

import { download } from '@/utils/general';
import { ShowcaseItem } from '@/data/showcaseExamples';

import classes from './showcaseCard.module.scss';

interface ShowcaseCardProps {
    example: ShowcaseItem;
    code: string;
}

const ShowcaseCard = ({ example, code }: ShowcaseCardProps) => {
    const { slug, title, description, fileName, Component } = example;
    const previewRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        previewRef.current?.setAttribute('inert', '');
    }, []);

    return (
        <article className={classes.card}>
            <div
                ref={previewRef}
                className={classes.card__previewWrapper}
                aria-hidden="true">
                <div className={classes.card__previewScale}>
                    <ShowcaseFrame>
                        <Component />
                    </ShowcaseFrame>
                </div>
                <div className={classes.card__fade} />
            </div>
            <div className={classes.card__body}>
                <Typography variant="heading6" htmlElement="h2" margin={false}>
                    {title}
                </Typography>
                <Typography
                    variant="body2"
                    margin={false}
                    className={classes.card__description}>
                    {description}
                </Typography>
                <div className={classes.card__actions}>
                    <Link
                        href={`/examples/${slug}`}
                        className={classes.card__view}
                        aria-label={`View the ${title.toLowerCase()}`}>
                        View full form
                    </Link>
                    <button
                        type="button"
                        onClick={() => download(code, fileName)}
                        className={classes.card__download}
                        aria-label={`Download the ${title.toLowerCase()} source`}>
                        Download source
                    </button>
                </div>
            </div>
        </article>
    );
};

export default ShowcaseCard;
