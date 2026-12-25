import { ComponentType } from 'react';

import SignUpForm from '@/examples/SignUpForm';
import SignInForm from '@/examples/SignInForm';
import ContactForm from '@/examples/ContactForm';
import PaymentForm from '@/examples/PaymentForm';
import VehicleRegistrationForm from '@/examples/VehicleRegistrationForm';
import TravelBookingForm from '@/examples/TravelBookingForm';
import ForgotPasswordForm from '@/examples/ForgotPasswordForm';
import ResetPasswordForm from '@/examples/ResetPasswordForm';
import TwoFactorForm from '@/examples/TwoFactorForm';
import ChangeEmailForm from '@/examples/ChangeEmailForm';
import ProfileSettingsForm from '@/examples/ProfileSettingsForm';
import InviteTeammateForm from '@/examples/InviteTeammateForm';
import AccountRecoveryForm from '@/examples/AccountRecoveryForm';
import DeleteAccountForm from '@/examples/DeleteAccountForm';
import NewsletterForm from '@/examples/NewsletterForm';
import WaitlistForm from '@/examples/WaitlistForm';
import CheckoutShippingForm from '@/examples/CheckoutShippingForm';
import CreditCardForm from '@/examples/CreditCardForm';
import DiscountCodeForm from '@/examples/DiscountCodeForm';
import ProductReviewForm from '@/examples/ProductReviewForm';
import ReturnRequestForm from '@/examples/ReturnRequestForm';
import GiftCardForm from '@/examples/GiftCardForm';
import PizzaOrderForm from '@/examples/PizzaOrderForm';
import SubscriptionPlanForm from '@/examples/SubscriptionPlanForm';
import BackInStockForm from '@/examples/BackInStockForm';
import WholesaleInquiryForm from '@/examples/WholesaleInquiryForm';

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
    },
    {
        slug: 'forgot-password',
        title: 'Forgot password form',
        description:
            'A single email field with custom valueMissing and typeMismatch messages, validated when the field loses focus.',
        fileName: 'ForgotPasswordForm.tsx',
        Component: ForgotPasswordForm
    },
    {
        slug: 'reset-password',
        title: 'Reset password form',
        description:
            'A strong password rule and a confirmation field that must equal it, built with useForm and the equals rule.',
        fileName: 'ResetPasswordForm.tsx',
        Component: ResetPasswordForm
    },
    {
        slug: 'two-factor-code',
        title: 'Two-factor verification form',
        description:
            'A one-time code field that combines the numeric and length rules, with live validation while typing.',
        fileName: 'TwoFactorForm.tsx',
        Component: TwoFactorForm
    },
    {
        slug: 'change-email',
        title: 'Change email form',
        description:
            "Uses the notExistIn rule so the new address can't be the one already on the account.",
        fileName: 'ChangeEmailForm.tsx',
        Component: ChangeEmailForm
    },
    {
        slug: 'profile-settings',
        title: 'Profile settings form',
        description:
            'Prefilled with initialValues, with a character range rule, a URL field and a Reset button wired to resetForm.',
        fileName: 'ProfileSettingsForm.tsx',
        Component: ProfileSettingsForm
    },
    {
        slug: 'invite-teammate',
        title: 'Invite teammate form',
        description:
            'Restricts invites to a company domain with the endsWith rule and asks for a role with a required Select.',
        fileName: 'InviteTeammateForm.tsx',
        Component: InviteTeammateForm
    },
    {
        slug: 'account-recovery',
        title: 'Account recovery form',
        description:
            'One field that accepts either an email address or a phone number, using combine.or.',
        fileName: 'AccountRecoveryForm.tsx',
        Component: AccountRecoveryForm
    },
    {
        slug: 'delete-account',
        title: 'Delete account form',
        description:
            'A destructive action guarded by a typed confirmation that must equal DELETE exactly.',
        fileName: 'DeleteAccountForm.tsx',
        Component: DeleteAccountForm
    },
    {
        slug: 'newsletter-signup',
        title: 'Newsletter signup form',
        description:
            'A multiple Select for topics that submits an array, plus a required consent checkbox.',
        fileName: 'NewsletterForm.tsx',
        Component: NewsletterForm
    },
    {
        slug: 'waitlist',
        title: 'Waitlist form with plain inputs',
        description:
            'Native inputs wired to FormFusion with useConnect, including a pattern override and linked error messages.',
        fileName: 'WaitlistForm.tsx',
        Component: WaitlistForm
    },
    {
        slug: 'checkout-shipping',
        title: 'Checkout shipping form',
        description:
            'A shipping address whose postal code pattern switches with the selected country, using @formfusion/postcodes.',
        fileName: 'CheckoutShippingForm.tsx',
        Component: CheckoutShippingForm
    },
    {
        slug: 'credit-card',
        title: 'Credit card form',
        description:
            'Masked card number and expiry date, the built-in card and CVC types, and autocomplete hints for faster checkout.',
        fileName: 'CreditCardForm.tsx',
        Component: CreditCardForm
    },
    {
        slug: 'discount-code',
        title: 'Discount code form',
        description:
            'Validates a promo code against a list of active codes with the existIn rule.',
        fileName: 'DiscountCodeForm.tsx',
        Component: DiscountCodeForm
    },
    {
        slug: 'product-review',
        title: 'Product review form',
        description:
            'A required star rating radio group, a title with a length range and a review with a minimum length.',
        fileName: 'ProductReviewForm.tsx',
        Component: ProductReviewForm
    },
    {
        slug: 'return-request',
        title: 'Return request form',
        description:
            'A masked order number checked against a custom pattern, a reason Select and optional details.',
        fileName: 'ReturnRequestForm.tsx',
        Component: ReturnRequestForm
    },
    {
        slug: 'gift-card',
        title: 'Gift card form',
        description:
            'A number field with min, max and step messages, and a live card preview powered by useFormState.',
        fileName: 'GiftCardForm.tsx',
        Component: GiftCardForm
    },
    {
        slug: 'pizza-order',
        title: 'Pizza order form',
        description:
            'Radio sizes, topping checkboxes and a quantity, with a running total that re-renders only itself through useFormState.',
        fileName: 'PizzaOrderForm.tsx',
        Component: PizzaOrderForm
    },
    {
        slug: 'subscription-plan',
        title: 'Subscription plan form',
        description:
            'Plan, billing cycle and seats read from useForm to show the price as the user chooses.',
        fileName: 'SubscriptionPlanForm.tsx',
        Component: SubscriptionPlanForm
    },
    {
        slug: 'back-in-stock',
        title: 'Back in stock alert form',
        description:
            'A short notification signup with a required size Select and an optional phone number.',
        fileName: 'BackInStockForm.tsx',
        Component: BackInStockForm
    },
    {
        slug: 'wholesale-inquiry',
        title: 'Wholesale inquiry form',
        description:
            'A business inquiry with a masked EIN, a company website and a volume Select.',
        fileName: 'WholesaleInquiryForm.tsx',
        Component: WholesaleInquiryForm
    }
];

export const getExampleBySlug = (slug: string) =>
    EXAMPLES.find((example) => example.slug === slug);

export const getPageCount = () =>
    Math.ceil(EXAMPLES.length / EXAMPLES_PER_PAGE);

export const getExamplesPage = (page: number) =>
    EXAMPLES.slice((page - 1) * EXAMPLES_PER_PAGE, page * EXAMPLES_PER_PAGE);

export default EXAMPLES;
