import { useState } from 'react';
import { Form, Input, Select, useForm } from 'formfusion';

const PLANS = [
    { value: 'starter', label: 'Starter: $8 per seat', price: 8 },
    { value: 'team', label: 'Team: $15 per seat', price: 15 },
    { value: 'business', label: 'Business: $25 per seat', price: 25 }
];
const CYCLES = [
    { value: 'monthly', label: 'Monthly' },
    { value: 'yearly', label: 'Yearly (2 months free)' }
];

const SubscriptionPlanForm = () => {
    const [confirmed, setConfirmed] = useState(false);
    const config = useForm({
        initialValues: { plan: 'team', cycle: 'monthly', seats: '5' },
        onSubmit: () => setConfirmed(true)
    });
    const { plan, cycle, seats } = config.values;
    const price = PLANS.find((p) => p.value === plan)?.price ?? 0;
    const months = cycle === 'yearly' ? 10 : 1;
    const total = price * (Number(seats) || 0) * months;

    return (
        <Form config={config} className="form">
            <fieldset className="group">
                <legend>Plan</legend>
                {PLANS.map((option) => (
                    <Input
                        key={option.value}
                        id={`plan-${option.value}`}
                        name="plan"
                        type="radio"
                        value={option.value}
                        label={option.label}
                        required
                    />
                ))}
            </fieldset>
            <div className="row">
                <Select
                    id="plan-cycle"
                    name="cycle"
                    label="Billing cycle"
                    options={CYCLES}
                    required
                />
                <Input
                    id="plan-seats"
                    name="seats"
                    type="number"
                    min={1}
                    max={500}
                    label="Seats"
                    required
                />
            </div>
            <p className="meta" aria-live="polite">
                <span>
                    {cycle === 'yearly' ? 'Billed yearly' : 'Billed monthly'}
                </span>
                <strong>${total}</strong>
            </p>
            {confirmed && (
                <div className="success" role="status">
                    Subscription started.
                </div>
            )}
            <button type="submit">Start subscription</button>
        </Form>
    );
};

export default SubscriptionPlanForm;
