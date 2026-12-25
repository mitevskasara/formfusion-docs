import ROUTES from './routes';

export const SITE_URL = 'https://formfusion-eta.vercel.app';
export const SITE_NAME = 'FormFusion';

const META_DATA = {
    url: `${SITE_URL}/${ROUTES.home}`,
    title: 'Lightweight library for easy building forms in React the right way',
    image: '/assets/meta-image.png',
    description:
        'Efficient solution for easy form management with built-in validation, input masking, full accessibility and completely customisable look.',
    keywords:
        'react,react form,forms, validation,react hook, form validation, javascript, javascript form'
};

export default META_DATA;
