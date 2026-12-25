import Seo from '@/components/Seo';
import Typography from '@/components/Typography';

import Header from '@/components/Header';
import LPFooter from '@/components/LPFooter';
import Link from '@/components/Link';
import ShowcaseExample from '@/components/ShowcaseExample';
import ShowcaseFrame from '@/components/ShowcaseFrame';

import EXAMPLES, { getExampleBySlug } from '@/data/showcaseExamples';
import { SITE_URL } from '@/constants/metaData';
import { download } from '@/utils/general';
import { readExampleSource } from '@/utils/server/exampleSource';
import { GetStaticProps } from 'next';

import classes from './example.module.scss';

interface IExampleProps {
    slug: string;
    code: string;
}

const ExamplePage = ({ slug, code }: IExampleProps) => {
    const example = getExampleBySlug(slug);

    if (!example) return null;

    const { title, description, Component, fileName } = example;

    return (
        <>
            <Seo
                title={`${title} example in React | FormFusion`}
                description={description}
                path={`/examples/${slug}`}
                type="article"
                jsonLd={{
                    '@context': 'https://schema.org',
                    '@type': 'BreadcrumbList',
                    itemListElement: [
                        {
                            '@type': 'ListItem',
                            position: 1,
                            name: 'Examples',
                            item: `${SITE_URL}/examples`
                        },
                        {
                            '@type': 'ListItem',
                            position: 2,
                            name: title,
                            item: `${SITE_URL}/examples/${slug}`
                        }
                    ]
                }}
            />
            <Header showMenu={false} />
            <main className={classes.container}>
                <Link href="/examples" className={classes.back}>
                    &larr; Back to all examples
                </Link>
                <div className={classes.header}>
                    <Typography variant="heading3" htmlElement="h1">
                        {title}
                    </Typography>
                    <Typography variant="body1">{description}</Typography>
                    <button
                        type="button"
                        className={classes.download}
                        onClick={() => download(code, fileName)}>
                        Download source
                    </button>
                </div>
                <ShowcaseExample code={code}>
                    <ShowcaseFrame>
                        <Component />
                    </ShowcaseFrame>
                </ShowcaseExample>
            </main>
            <LPFooter />
        </>
    );
};

export async function getStaticPaths() {
    return {
        paths: EXAMPLES.map((example) => ({ params: { slug: example.slug } })),
        fallback: false
    };
}

export const getStaticProps: GetStaticProps<IExampleProps> = async ({
    params
}) => {
    const slug = String(params?.slug);
    const example = getExampleBySlug(slug);

    if (!example) {
        return { notFound: true };
    }

    return {
        props: { slug, code: readExampleSource(example.fileName) }
    };
};

export default ExamplePage;
