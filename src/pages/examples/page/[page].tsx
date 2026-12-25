import { GetStaticPaths, GetStaticProps } from 'next';

import ExamplesGallery, {
    ExamplesGalleryProps
} from '@/components/ExamplesGallery';
import { getPageCount } from '@/data/showcaseExamples';
import { getGalleryProps } from '@/utils/server/examplesGallery';

const ExamplesGalleryPage = (props: ExamplesGalleryProps) => (
    <ExamplesGallery {...props} />
);

export const getStaticPaths: GetStaticPaths = async () => ({
    paths: Array.from({ length: getPageCount() - 1 }, (_, i) => ({
        params: { page: String(i + 2) }
    })),
    fallback: false
});

export const getStaticProps: GetStaticProps<ExamplesGalleryProps> = async ({
    params
}) => {
    const page = Number(params?.page);
    if (!Number.isInteger(page) || page < 2 || page > getPageCount()) {
        return { notFound: true };
    }
    return { props: getGalleryProps(page) };
};

export default ExamplesGalleryPage;
