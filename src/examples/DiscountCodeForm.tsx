import { useState } from 'react';
import { Form, Input, rules } from 'formfusion';

const ACTIVE_CODES = ['SAVE10', 'WELCOME15', 'FREESHIP'];

const DiscountCodeForm = () => {
    const [applied, setApplied] = useState('');

    return (
        <Form
            onSubmit={(values) => setApplied(values.code)}
            validateOnChange
            className="form">
            <Input
                id="discount-code"
                name="code"
                type={rules.existIn(ACTIVE_CODES)}
                label="Discount code"
                placeholder="SAVE10"
                helperText="Try SAVE10, WELCOME15 or FREESHIP"
                autoComplete="off"
                required
                validation={{
                    patternMismatch: "This code isn't valid or has expired"
                }}
            />
            {applied && (
                <div className="success" role="status">
                    {applied} applied to your order.
                </div>
            )}
            <button type="submit">Apply</button>
        </Form>
    );
};

export default DiscountCodeForm;
