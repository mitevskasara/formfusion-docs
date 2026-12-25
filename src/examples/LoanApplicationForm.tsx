import { useState } from 'react';
import { Form, Input, Select } from 'formfusion';

const EMPLOYMENT = [
    { value: 'employed', label: 'Employed' },
    { value: 'self-employed', label: 'Self-employed' },
    { value: 'retired', label: 'Retired' },
    { value: 'student', label: 'Student' }
];

const LoanApplicationForm = () => {
    const [applied, setApplied] = useState(false);

    return (
        <Form onSubmit={() => setApplied(true)} validateOnBlur className="form">
            <Input
                id="loan-amount"
                name="amount"
                type="number"
                min={1000}
                max={50000}
                step={500}
                label="Loan amount (USD)"
                required
                validation={{
                    rangeUnderflow: 'The minimum loan is $1,000',
                    rangeOverflow: 'The maximum loan is $50,000',
                    stepMismatch: 'Choose an amount in steps of $500'
                }}
            />
            <Input
                id="loan-term"
                name="term"
                type="number"
                min={6}
                max={60}
                label="Term (months)"
                required
            />
            <Input
                id="loan-ssn"
                name="ssn"
                type="ssn"
                label="Social Security number"
                placeholder="123-45-6789"
                mask="###-##-####"
                inputMode="numeric"
                autoComplete="off"
                required
            />
            <Select
                id="loan-employment"
                name="employment"
                label="Employment status"
                options={EMPLOYMENT}
                required
            />
            <Input
                id="loan-income"
                name="income"
                type="currency"
                label="Annual income"
                placeholder="$55,000"
                inputMode="decimal"
                required
            />
            <Input
                id="loan-consent"
                name="creditCheck"
                type="checkbox"
                label="I agree to a soft credit check"
                required
                validation={{
                    valueMissing: 'We need your consent to continue'
                }}
            />
            <div className="success" role="status">
                {applied && (
                    <>Application received. We&apos;ll email you a decision.</>
                )}
            </div>
            <button type="submit">Check my rate</button>
        </Form>
    );
};

export default LoanApplicationForm;
