import { useState } from 'react';
import {
    Form,
    Input,
    Textarea,
    useForm,
    useFormState,
    FormConfig
} from 'formfusion';

const GiftCardPreview = ({ form }: { form: FormConfig }) => {
    const values = useFormState(form, (state) => state.values);

    return (
        <dl className="summary" aria-live="polite">
            <dt>To</dt>
            <dd>{values.recipientName || 'Recipient'}</dd>
            <dt>Amount</dt>
            <dd>${values.amount || '0'}</dd>
            <dt>Message</dt>
            <dd>{values.message || 'Your message appears here'}</dd>
        </dl>
    );
};

const GiftCardForm = () => {
    const [sent, setSent] = useState(false);
    const config = useForm({
        initialValues: { recipientName: '', amount: '50', message: '' },
        validateOnBlur: true,
        onSubmit: () => setSent(true)
    });

    return (
        <Form config={config} className="form">
            <Input
                id="gift-recipient-name"
                name="recipientName"
                type="alphabetic"
                label="Recipient name"
                required
            />
            <Input
                id="gift-recipient-email"
                name="recipientEmail"
                type="email"
                label="Recipient email"
                required
            />
            <Input
                id="gift-amount"
                name="amount"
                type="number"
                min={10}
                max={500}
                step={5}
                label="Amount (USD)"
                required
                validation={{
                    rangeUnderflow: 'Gift cards start at $10',
                    rangeOverflow: 'Gift cards go up to $500',
                    stepMismatch: 'Choose an amount in steps of $5'
                }}
            />
            <Textarea
                id="gift-message"
                name="message"
                label="Personal message"
                maxLength={140}
                rows={3}
            />
            <GiftCardPreview form={config} />
            {sent && (
                <div className="success" role="status">
                    Gift card on its way!
                </div>
            )}
            <button type="submit">Send gift card</button>
        </Form>
    );
};

export default GiftCardForm;
