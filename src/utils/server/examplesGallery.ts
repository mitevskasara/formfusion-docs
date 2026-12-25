import { getExamplesPage, getPageCount } from '@/data/showcaseExamples';
import { ExamplesGalleryProps } from '@/components/ExamplesGallery';
import { readExampleSource } from './exampleSource';

export const getGalleryProps = (page: number): ExamplesGalleryProps => ({
    page,
    pageCount: getPageCount(),
    items: getExamplesPage(page).map(({ slug, fileName }) => ({
        slug,
        code: readExampleSource(fileName)
    }))
});
