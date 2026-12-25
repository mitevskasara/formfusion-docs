import { useState } from 'react';
import { Form, Input, Select } from 'formfusion';

const SIZES = [
    { value: 's', label: 'S' },
    { value: 'm', label: 'M' },
    { value: 'l', label: 'L' },
    { value: 'xl', label: 'XL' }
];

const BackInStockForm = () => {
    const [notified, setNotified] = useState(false);

    return (
        <Form
            onSubmit={() => setNotified(true)}
            validateOnBlur
            className="form">
            <p className="hint">
                The Linen Shirt in your size is sold out. We&apos;ll tell you
                the moment it&apos;s back.
            </p>
            <Select
                id="restock-size"
                name="size"
                label="Size"
                options={SIZES}
                required
                validation="Choose the size you need"
            />
            <Input
                id="restock-email"
                name="email"
                type="email"
                label="Email address"
                required
            />
            <Input
                id="restock-sms"
                name="phone"
                type="tel"
                label="Also text me (optional)"
                placeholder="+1 555 123 4567"
                autoComplete="tel"
            />
            <div className="success" role="status">
                {notified && (
                    <>We&apos;ll let you know as soon as it&apos;s back.</>
                )}
            </div>
            <button type="submit">Notify me</button>
        </Form>
    );
};

export default BackInStockForm;
