import { useState } from 'react';
import { Form, Input, Select, Textarea, useForm } from 'formfusion';
import iban from '@formfusion/iban';

const IBAN: Record<string, string> = iban;

const COUNTRIES = [
    { value: 'de', label: 'Germany', example: 'DE89370400440532013000' },
    { value: 'fr', label: 'France', example: 'FR1420041010050500013M02606' },
    { value: 'nl', label: 'Netherlands', example: 'NL91ABNA0417164300' },
    { value: 'es', label: 'Spain', example: 'ES9121000418450200051332' }
];

const BankTransferForm = () => {
    const [sent, setSent] = useState(false);
    const config = useForm({
        initialValues: { country: 'de' },
        validateOnBlur: true,
        onSubmit: () => setSent(true)
    });
    const country = config.values.country || 'de';
    const current = COUNTRIES.find((c) => c.value === country) ?? COUNTRIES[0];

    return (
        <Form config={config} className="form">
            <Input
                id="transfer-recipient"
                name="recipient"
                type="text"
                label="Recipient name"
                required
            />
            <Select
                id="transfer-country"
                name="country"
                label="Recipient bank country"
                options={COUNTRIES}
                required
            />
            <Input
                key={country}
                id="transfer-iban"
                name="iban"
                type={IBAN[country]}
                label="IBAN"
                placeholder={current.example}
                required
                validation={{
                    patternMismatch: `Enter a ${current.label} IBAN without spaces`
                }}
            />
            <Input
                id="transfer-bic"
                name="bic"
                type="bic"
                label="BIC / SWIFT"
                placeholder="COBADEFFXXX"
                required
            />
            <Input
                id="transfer-amount"
                name="amount"
                type="currency"
                label="Amount (EUR)"
                placeholder="1,250.00"
                inputMode="decimal"
                required
                validation={{
                    patternMismatch:
                        'Use digits with an optional two-digit decimal, e.g. 1,250.00'
                }}
            />
            <Textarea
                id="transfer-reference"
                name="reference"
                label="Payment reference"
                maxLength={140}
                rows={2}
            />
            {sent && (
                <div className="success" role="status">
                    Transfer scheduled.
                </div>
            )}
            <button type="submit">Review transfer</button>
        </Form>
    );
};

export default BankTransferForm;
