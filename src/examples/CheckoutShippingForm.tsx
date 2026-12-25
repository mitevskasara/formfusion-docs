import { useState } from 'react';
import { Form, Input, Select, rules, useForm } from 'formfusion';
import postcodes from '@formfusion/postcodes';

const POSTCODES: Record<string, string | null> = postcodes;

const COUNTRIES = [
    { value: 'us', label: 'United States', example: '94105' },
    { value: 'gb', label: 'United Kingdom', example: 'SW1A 1AA' },
    { value: 'ca', label: 'Canada', example: 'K1A 0B1' },
    { value: 'nl', label: 'Netherlands', example: '1012 AB' },
    { value: 'jp', label: 'Japan', example: '100-0001' }
];

const CheckoutShippingForm = () => {
    const [placed, setPlaced] = useState(false);
    const config = useForm({
        initialValues: { country: 'us' },
        validateOnBlur: true,
        onSubmit: () => setPlaced(true)
    });
    const country = config.values.country || 'us';
    const current = COUNTRIES.find((c) => c.value === country) ?? COUNTRIES[0];

    return (
        <Form config={config} className="form">
            <Input
                id="shipping-name"
                name="fullName"
                type={rules.minCharacters(2)}
                label="Full name"
                autoComplete="name"
                required
            />
            <Input
                id="shipping-street"
                name="street"
                type="text"
                label="Street address"
                autoComplete="street-address"
                required
            />
            <div className="row">
                <Input
                    id="shipping-city"
                    name="city"
                    type="text"
                    label="City"
                    autoComplete="address-level2"
                    required
                />
                <Select
                    id="shipping-country"
                    name="country"
                    label="Country"
                    options={COUNTRIES}
                    required
                />
            </div>
            <Input
                key={country}
                id="shipping-postcode"
                name="postcode"
                type={POSTCODES[country] ?? 'text'}
                label="Postal code"
                placeholder={current.example}
                autoComplete="postal-code"
                required
                validation={{
                    patternMismatch: `Enter a ${current.label} postal code, e.g. ${current.example}`
                }}
            />
            <Input
                id="shipping-same-billing"
                name="sameAsBilling"
                type="checkbox"
                label="Billing address is the same"
                defaultChecked
            />
            <div className="success" role="status">
                {placed && (
                    <>Shipping to {current.label}. Continue to payment.</>
                )}
            </div>
            <button type="submit">Continue to payment</button>
        </Form>
    );
};

export default CheckoutShippingForm;
