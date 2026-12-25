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
import BankTransferForm from '@/examples/BankTransferForm';
import CryptoWalletForm from '@/examples/CryptoWalletForm';
import LoanApplicationForm from '@/examples/LoanApplicationForm';
import TaxDetailsForm from '@/examples/TaxDetailsForm';
import InvoiceForm from '@/examples/InvoiceForm';
import ExpenseReportForm from '@/examples/ExpenseReportForm';
import HotelBookingForm from '@/examples/HotelBookingForm';
import FlightSearchForm from '@/examples/FlightSearchForm';
import RestaurantReservationForm from '@/examples/RestaurantReservationForm';
import EventRegistrationForm from '@/examples/EventRegistrationForm';
import AppointmentBookingForm from '@/examples/AppointmentBookingForm';
import PatientIntakeForm from '@/examples/PatientIntakeForm';
import JobApplicationForm from '@/examples/JobApplicationForm';
import BugReportForm from '@/examples/BugReportForm';
import SupportTicketForm from '@/examples/SupportTicketForm';
import FeedbackSurveyForm from '@/examples/FeedbackSurveyForm';
import WebhookForm from '@/examples/WebhookForm';
import ServerConfigForm from '@/examples/ServerConfigForm';
import ColorThemeForm from '@/examples/ColorThemeForm';
import RepositoryForm from '@/examples/RepositoryForm';
import CourseEnrollmentForm from '@/examples/CourseEnrollmentForm';
import LibraryReservationForm from '@/examples/LibraryReservationForm';
import VolunteerSignupForm from '@/examples/VolunteerSignupForm';
import PropertyInquiryForm from '@/examples/PropertyInquiryForm';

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
    },
    {
        slug: 'bank-transfer',
        title: 'Bank transfer form',
        description:
            "An IBAN pattern that follows the recipient's country with @formfusion/iban, plus BIC and currency validation.",
        fileName: 'BankTransferForm.tsx',
        Component: BankTransferForm
    },
    {
        slug: 'crypto-wallet-address',
        title: 'Crypto wallet address form',
        description:
            'Switches between the built-in Bitcoin and Ethereum address types based on the selected network.',
        fileName: 'CryptoWalletForm.tsx',
        Component: CryptoWalletForm
    },
    {
        slug: 'loan-application',
        title: 'Loan application form',
        description:
            'Range and step messages on the loan amount, a masked SSN and a currency field for annual income.',
        fileName: 'LoanApplicationForm.tsx',
        Component: LoanApplicationForm
    },
    {
        slug: 'tax-details',
        title: 'Tax details form',
        description:
            'Country-specific TIN and VAT patterns from @formfusion/tin and @formfusion/vat, with a VAT field shown only when needed.',
        fileName: 'TaxDetailsForm.tsx',
        Component: TaxDetailsForm
    },
    {
        slug: 'invoice',
        title: 'Invoice form',
        description:
            'A masked invoice number with a custom pattern, a due date that has to be in the future and an amount with cents.',
        fileName: 'InvoiceForm.tsx',
        Component: InvoiceForm
    },
    {
        slug: 'expense-report',
        title: 'Expense report form',
        description:
            "A purchase date that can't be in the future, a required receipt upload and a business purpose with a minimum length.",
        fileName: 'ExpenseReportForm.tsx',
        Component: ExpenseReportForm
    },
    {
        slug: 'hotel-booking',
        title: 'Hotel booking form',
        description:
            "Check-out can't be before check-in: its minimum date follows the check-in value from useForm.",
        fileName: 'HotelBookingForm.tsx',
        Component: HotelBookingForm
    },
    {
        slug: 'flight-search',
        title: 'Flight search form',
        description:
            "Three-letter airport codes built with combine.and, and a destination that can't equal the departure.",
        fileName: 'FlightSearchForm.tsx',
        Component: FlightSearchForm
    },
    {
        slug: 'restaurant-reservation',
        title: 'Restaurant reservation form',
        description:
            'Opening hours enforced with time min, max and 15-minute steps, each with its own message.',
        fileName: 'RestaurantReservationForm.tsx',
        Component: RestaurantReservationForm
    },
    {
        slug: 'event-registration',
        title: 'Event registration form',
        description:
            'A required ticket radio group, a multiple Select for dietary needs and a badge name with a length limit.',
        fileName: 'EventRegistrationForm.tsx',
        Component: EventRegistrationForm
    },
    {
        slug: 'appointment-booking',
        title: 'Appointment booking form',
        description:
            'A service Select with date and time fields limited to opening hours in half-hour slots.',
        fileName: 'AppointmentBookingForm.tsx',
        Component: AppointmentBookingForm
    },
    {
        slug: 'patient-intake',
        title: 'Patient intake form',
        description:
            "A date of birth that can't be in the future, an insurance Select and a required confirmation.",
        fileName: 'PatientIntakeForm.tsx',
        Component: PatientIntakeForm
    },
    {
        slug: 'job-application',
        title: 'Job application form',
        description:
            'A LinkedIn URL checked with startsWith, a PDF upload and a cover letter with minimum and maximum length.',
        fileName: 'JobApplicationForm.tsx',
        Component: JobApplicationForm
    },
    {
        slug: 'bug-report',
        title: 'Bug report form',
        description:
            'Severity and affected browsers as Selects, an optional URL and reproduction steps with a minimum length.',
        fileName: 'BugReportForm.tsx',
        Component: BugReportForm
    },
    {
        slug: 'support-ticket',
        title: 'Support ticket form',
        description:
            'An optional account ID validated with the uuid type and a required priority radio group.',
        fileName: 'SupportTicketForm.tsx',
        Component: SupportTicketForm
    },
    {
        slug: 'feedback-survey',
        title: 'Feedback survey form',
        description:
            'A 0 to 10 recommendation score whose follow-up question changes with the answer.',
        fileName: 'FeedbackSurveyForm.tsx',
        Component: FeedbackSurveyForm
    },
    {
        slug: 'webhook-settings',
        title: 'Webhook settings form',
        description:
            'An https-only endpoint built with combine.and, event subscriptions and a long signing secret.',
        fileName: 'WebhookForm.tsx',
        Component: WebhookForm
    },
    {
        slug: 'server-configuration',
        title: 'Server configuration form',
        description:
            'A hostname with the fqdn type, an IPv4 or IPv6 address with combine.or, and the port type.',
        fileName: 'ServerConfigForm.tsx',
        Component: ServerConfigForm
    },
    {
        slug: 'color-theme',
        title: 'Color theme form',
        description:
            'The hex-color type with a live button preview that reads the form state through useFormState.',
        fileName: 'ColorThemeForm.tsx',
        Component: ColorThemeForm
    },
    {
        slug: 'new-repository',
        title: 'New repository form',
        description:
            'A custom regex combined with notExistIn to reject reserved names, plus visibility and license choices.',
        fileName: 'RepositoryForm.tsx',
        Component: RepositoryForm
    },
    {
        slug: 'course-enrollment',
        title: 'Course enrollment form',
        description:
            'A masked student ID, a term Select and a multiple Select for courses that submits an array.',
        fileName: 'CourseEnrollmentForm.tsx',
        Component: CourseEnrollmentForm
    },
    {
        slug: 'library-reservation',
        title: 'Library reservation form',
        description:
            'A 10-digit card number and an ISBN field that accepts ISBN-10 or ISBN-13 with combine.or.',
        fileName: 'LibraryReservationForm.tsx',
        Component: LibraryReservationForm
    },
    {
        slug: 'volunteer-signup',
        title: 'Volunteer signup form',
        description:
            'A minimum age with its own message, plus availability and skills as multiple Selects.',
        fileName: 'VolunteerSignupForm.tsx',
        Component: VolunteerSignupForm
    },
    {
        slug: 'property-inquiry',
        title: 'Property inquiry form',
        description:
            'A UK postcode from @formfusion/postcodes, a budget in pounds and a multiple Select for property types.',
        fileName: 'PropertyInquiryForm.tsx',
        Component: PropertyInquiryForm
    }
];

export const getExampleBySlug = (slug: string) =>
    EXAMPLES.find((example) => example.slug === slug);

export const getPageCount = () =>
    Math.ceil(EXAMPLES.length / EXAMPLES_PER_PAGE);

export const getExamplesPage = (page: number) =>
    EXAMPLES.slice((page - 1) * EXAMPLES_PER_PAGE, page * EXAMPLES_PER_PAGE);

export default EXAMPLES;
