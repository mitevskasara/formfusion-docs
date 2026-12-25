import { useEffect, useState } from 'react';
import { Form, Input, Select, Textarea } from 'formfusion';

const CATEGORIES = [
    { value: 'travel', label: 'Travel' },
    { value: 'meals', label: 'Meals' },
    { value: 'equipment', label: 'Equipment' },
    { value: 'software', label: 'Software' }
];

const ExpenseReportForm = () => {
    const [today, setToday] = useState<string>();
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => setToday(new Date().toISOString().slice(0, 10)), []);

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
            {submitted && (
                <div className="success" role="status">
                    Expense submitted for approval.
                </div>
            )}
            <button type="submit">Submit expense</button>
        </Form>
    );
};

export default ExpenseReportForm;
