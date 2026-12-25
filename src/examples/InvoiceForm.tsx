import { useEffect, useState } from 'react';
import { Form, Input, Select, Textarea } from 'formfusion';

/** Formats a date as YYYY-MM-DD in the visitor's timezone, the format date inputs expect. */
const toLocalDate = (date: Date) =>
    [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, '0'),
        String(date.getDate()).padStart(2, '0')
    ].join('-');

const CURRENCIES = [
    { value: 'usd', label: 'USD' },
    { value: 'eur', label: 'EUR' },
    { value: 'gbp', label: 'GBP' }
];

const InvoiceForm = () => {
    const [today, setToday] = useState<string>();
    const [created, setCreated] = useState('');

    useEffect(() => setToday(toLocalDate(new Date())), []);

    return (
        <Form
            onSubmit={(values) => setCreated(values.number)}
            validateOnBlur
            className="form">
            <Input
                id="invoice-number"
                name="number"
                pattern="INV-\d{4}-\d{3}"
                mask="INV-####-###"
                label="Invoice number"
                placeholder="INV-2026-001"
                required
                validation={{ patternMismatch: 'Use the format INV-2026-001' }}
            />
            <Input
                id="invoice-client-email"
                name="clientEmail"
                type="email"
                label="Client email"
                required
            />
            <div className="row">
                <Input
                    id="invoice-amount"
                    name="amount"
                    type="number"
                    min={1}
                    step={0.01}
                    label="Amount"
                    required
                />
                <Select
                    id="invoice-currency"
                    name="currency"
                    label="Currency"
                    options={CURRENCIES}
                    required
                />
            </div>
            <Input
                id="invoice-due"
                name="dueDate"
                type="date"
                min={today}
                label="Due date"
                required
                validation={{
                    rangeUnderflow: 'The due date has to be in the future'
                }}
            />
            <Textarea
                id="invoice-notes"
                name="notes"
                label="Notes for the client"
                rows={2}
            />
            <div className="success" role="status">
                {created && <>Invoice {created} created.</>}
            </div>
            <button type="submit">Create invoice</button>
        </Form>
    );
};

export default InvoiceForm;
