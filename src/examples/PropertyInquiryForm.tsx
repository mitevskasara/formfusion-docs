import { useState } from 'react';
import { Form, Input, Select, Textarea } from 'formfusion';
import postcodes from '@formfusion/postcodes';

const POSTCODES: Record<string, string | null> = postcodes;

const PROPERTY_TYPES = [
    { value: 'flat', label: 'Flat' },
    { value: 'house', label: 'House' },
    { value: 'bungalow', label: 'Bungalow' }
];

const PropertyInquiryForm = () => {
    const [sent, setSent] = useState(false);

    return (
        <Form onSubmit={() => setSent(true)} validateOnBlur className="form">
            <Select
                id="property-type"
                name="type"
                label="Property type"
                options={PROPERTY_TYPES}
                multiple
                required
            />
            <div className="row">
                <Input
                    id="property-bedrooms"
                    name="bedrooms"
                    type="number"
                    min={1}
                    max={8}
                    label="Bedrooms"
                    required
                />
                <Input
                    id="property-budget"
                    name="budget"
                    type="currency"
                    label="Budget (GBP)"
                    placeholder="£450,000"
                    inputMode="decimal"
                    required
                />
            </div>
            <Input
                id="property-postcode"
                name="postcode"
                type={POSTCODES.gb ?? 'text'}
                label="Preferred area (UK postcode)"
                placeholder="SW1A 1AA"
                required
                validation={{
                    patternMismatch: 'Enter a UK postcode, e.g. SW1A 1AA'
                }}
            />
            <Input
                id="property-phone"
                name="phone"
                type="tel"
                label="Phone number"
                required
            />
            <Textarea
                id="property-notes"
                name="notes"
                label="Must-haves (optional)"
                placeholder="Garden, parking, near a station…"
                rows={2}
            />
            {sent && (
                <div className="success" role="status">
                    Inquiry sent. An agent will call you soon.
                </div>
            )}
            <button type="submit">Request viewings</button>
        </Form>
    );
};

export default PropertyInquiryForm;
