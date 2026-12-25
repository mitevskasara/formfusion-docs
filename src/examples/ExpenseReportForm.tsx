import { useEffect, useState } from 'react';
import { Form, Input, Select, Textarea } from 'formfusion';

/** Formats a date as YYYY-MM-DD in the visitor's timezone, the format date inputs expect. */
const toLocalDate = (date: Date) =>
    [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, '0'),
        String(date.getDate()).padStart(2, '0')
    ].join('-');

const CATEGORIES = [
    { value: 'travel', label: 'Travel' },
    { value: 'meals', label: 'Meals' },
    { value: 'equipment', label: 'Equipment' },
    { value: 'software', label: 'Software' }
];

const ExpenseReportForm = () => {
    const [today, setToday] = useState<string>();
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => setToday(toLocalDate(new Date())), []);

    return (
        <Form
            onSubmit={() => setSubmitted(true)}
            validateOnBlur
            className="form">
            <Input
                id="expense-date"
                name="date"
                type="date"
                max={today}
                label="Date of purchase"
                required
                validation={{
                    rangeOverflow: "Expenses can't be in the future"
                }}
            />
            <Select
                id="expense-category"
                name="category"
                label="Category"
                options={CATEGORIES}
                required
            />
            <Input
                id="expense-amount"
                name="amount"
                type="number"
                min={0.01}
                step={0.01}
                label="Amount"
                required
            />
            <Input
                id="expense-receipt"
                name="receipt"
                type="file"
                accept="image/*,application/pdf"
                label="Receipt (image or PDF)"
                required
                validation={{
                    valueMissing: 'Attach a receipt to claim this expense'
                }}
            />
            <Textarea
                id="expense-purpose"
                name="purpose"
                label="Business purpose"
                minLength={10}
                rows={2}
                required
            />
            <div className="success" role="status">
                {submitted && <>Expense submitted for approval.</>}
            </div>
            <button type="submit">Submit expense</button>
        </Form>
    );
};

export default ExpenseReportForm;
