import { useState } from 'react';
import { Form, Input, Select, useForm } from 'formfusion';
import tin from '@formfusion/tin';
import vat from '@formfusion/vat';

const TIN: Record<string, string> = tin;
const VAT: Record<string, string> = vat;

const COUNTRIES = [
    { value: 'de', label: 'Germany', tin: '12345678901', vat: 'DE123456789' },
    {
        value: 'fr',
        label: 'France',
        tin: '12 34 567 890 123',
        vat: 'FR12345678901'
    },
    {
        value: 'nl',
        label: 'Netherlands',
        tin: '123456789',
        vat: 'NL123456789B01'
    },
    { value: 'es', label: 'Spain', tin: '12345678Z', vat: 'ESX1234567X' }
];

const TaxDetailsForm = () => {
    const [saved, setSaved] = useState(false);
    const config = useForm({
        initialValues: { country: 'de', business: false },
        validateOnBlur: true,
        onSubmit: () => setSaved(true)
    });
    const { country = 'de', business } = config.values;
    const current = COUNTRIES.find((c) => c.value === country) ?? COUNTRIES[0];

    return (
        <Form config={config} className="form">
            <Select
                id="tax-country"
                name="country"
                label="Tax residence"
                options={COUNTRIES}
                required
            />
            <Input
                key={`tin-${country}`}
                id="tax-tin"
                name="tin"
                type={TIN[country]}
                label="Tax identification number"
                placeholder={current.tin}
                required
                validation={{
                    patternMismatch: `Enter a ${current.label} TIN, e.g. ${current.tin}`
                }}
            />
            <Input
                id="tax-business"
                name="business"
                type="checkbox"
                label="I'm registered for VAT"
            />
            {business && (
                <Input
                    key={`vat-${country}`}
                    id="tax-vat"
                    name="vat"
                    type={VAT[country]}
                    label="VAT number"
                    placeholder={current.vat}
                    required
                    validation={{
                        patternMismatch: `Enter a ${current.label} VAT number, e.g. ${current.vat}`
                    }}
                />
            )}
            {saved && (
                <div className="success" role="status">
                    Tax details saved.
                </div>
            )}
            <button type="submit">Save tax details</button>
        </Form>
    );
};

export default TaxDetailsForm;
