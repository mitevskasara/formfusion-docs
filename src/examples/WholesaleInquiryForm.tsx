import { useState } from 'react';
import { Form, Input, Select, Textarea, rules } from 'formfusion';

const VOLUMES = [
    { value: '100-500', label: '100 to 500 units' },
    { value: '500-2000', label: '500 to 2,000 units' },
    { value: '2000+', label: 'More than 2,000 units' }
];

const WholesaleInquiryForm = () => {
    const [company, setCompany] = useState('');

    return (
        <Form
            onSubmit={(values) => setCompany(values.company)}
            validateOnBlur
            className="form">
            <Input
                id="wholesale-company"
                name="company"
                type={rules.minCharacters(2)}
                label="Company name"
                autoComplete="organization"
                required
            />
            <Input
                id="wholesale-ein"
                name="ein"
                type="ein"
                label="EIN"
                placeholder="12-3456789"
                mask="##-#######"
                inputMode="numeric"
                required
                validation={{ patternMismatch: 'EINs look like 12-3456789' }}
            />
            <Input
                id="wholesale-website"
                name="website"
                type="url"
                label="Company website"
                placeholder="https://"
            />
            <Select
                id="wholesale-volume"
                name="volume"
                label="Expected monthly volume"
                options={VOLUMES}
                required
            />
            <Textarea
                id="wholesale-notes"
                name="notes"
                label="Which products are you interested in?"
                rows={3}
                required
            />
            <div className="success" role="status">
                {company && (
                    <>
                        Thanks, {company}. Our wholesale team will reply within
                        2 business days.
                    </>
                )}
            </div>
            <button type="submit">Send inquiry</button>
        </Form>
    );
};

export default WholesaleInquiryForm;
