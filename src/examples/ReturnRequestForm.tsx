import { useState } from 'react';
import { Form, Input, Select, Textarea } from 'formfusion';

const REASONS = [
    { value: 'damaged', label: 'Arrived damaged' },
    { value: 'wrong-item', label: 'Wrong item received' },
    { value: 'size', label: "Doesn't fit" },
    { value: 'changed-mind', label: 'Changed my mind' }
];

const ReturnRequestForm = () => {
    const [order, setOrder] = useState('');

    return (
        <Form
            onSubmit={(values) => setOrder(values.order)}
            validateOnBlur
            className="form">
            <Input
                id="return-order"
                name="order"
                pattern="ORD-\d{6}"
                mask="ORD-######"
                label="Order number"
                placeholder="ORD-123456"
                required
                validation={{
                    patternMismatch: 'Order numbers look like ORD-123456'
                }}
            />
            <Input
                id="return-email"
                name="email"
                type="email"
                label="Email used for the order"
                required
            />
            <Select
                id="return-reason"
                name="reason"
                label="Reason for return"
                options={REASONS}
                required
            />
            <Textarea
                id="return-details"
                name="details"
                label="Details (optional)"
                rows={3}
                maxLength={500}
            />
            {order && (
                <div className="success" role="status">
                    Return label for {order} sent to your email.
                </div>
            )}
            <button type="submit">Request return</button>
        </Form>
    );
};

export default ReturnRequestForm;
