import ExamplesGallery, {
    ExamplesGalleryProps
} from '@/components/ExamplesGallery';
import { getGalleryProps } from '@/utils/server/examplesGallery';

const ExamplesPage = (props: ExamplesGalleryProps) => (
    <ExamplesGallery {...props} />
);

export async function getStaticProps() {
    return { props: getGalleryProps(1) };
}

export default ExamplesPage;
