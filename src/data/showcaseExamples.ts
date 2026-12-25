import { ComponentType } from 'react';

import SignUpForm from '@/examples/SignUpForm';
import SignInForm from '@/examples/SignInForm';
import ContactForm from '@/examples/ContactForm';
import PaymentForm from '@/examples/PaymentForm';
import VehicleRegistrationForm from '@/examples/VehicleRegistrationForm';
import TravelBookingForm from '@/examples/TravelBookingForm';

export interface ShowcaseItem {
    slug: string;
    title: string;
    description: string;
    fileName: string;
    Component: ComponentType;
}

export const EXAMPLES_PER_PAGE = 6;

const EXAMPLES: ShowcaseItem[] = [
    {
        slug: 'sign-up',
        title: 'Sign up form',
        description:
            'Username, email and password validation, a masked phone number and a required terms checkbox with a custom error message.',
        fileName: 'SignUpForm.tsx',
        Component: SignUpForm
    },
    {
        slug: 'sign-in',
        title: 'Sign in form',
        description:
            'A minimal login form showing how to override the default browser validation messages with your own copy.',
        fileName: 'SignInForm.tsx',
        Component: SignInForm
    },
    {
        slug: 'contact-us',
        title: 'Contact us form',
        description:
            'Combined validation rules, a Select for the subject, a Textarea for the message, and a masked phone field.',
        fileName: 'ContactForm.tsx',
        Component: ContactForm
    },
    {
        slug: 'international-payment',
        title: 'International payment form',
        description:
            'Country-aware VAT and IBAN validation using @formfusion/vat and @formfusion/iban, plus the built-in currency type.',
        fileName: 'PaymentForm.tsx',
        Component: PaymentForm
    },
    {
        slug: 'vehicle-registration',
        title: 'Vehicle registration form',
        description:
            'Licence plate, postcode and phone number validation that switches pattern by country, using three FormFusion sub-libraries at once.',
        fileName: 'VehicleRegistrationForm.tsx',
        Component: VehicleRegistrationForm
    },
    {
        slug: 'travel-booking',
        title: 'Travel booking form',
        description:
            'Passport and phone number validation per nationality, with a conditional EU Tax ID field that only appears where one applies.',
        fileName: 'TravelBookingForm.tsx',
        Component: TravelBookingForm
    }
];

export const getExampleBySlug = (slug: string) =>
    EXAMPLES.find((example) => example.slug === slug);

export const getPageCount = () =>
    Math.ceil(EXAMPLES.length / EXAMPLES_PER_PAGE);

export const getExamplesPage = (page: number) =>
    EXAMPLES.slice((page - 1) * EXAMPLES_PER_PAGE, page * EXAMPLES_PER_PAGE);

export default EXAMPLES;
