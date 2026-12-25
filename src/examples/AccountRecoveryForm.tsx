import { useState } from 'react';
import { Form, Input, combine, rules } from 'formfusion';

const AccountRecoveryForm = () => {
    const [contact, setContact] = useState('');

    return (
        <Form
            onSubmit={(values) => setContact(values.contact)}
            validateOnBlur
            className="form">
            <Input
                id="recovery-contact"
                name="contact"
                type={combine.or(rules.email, rules.tel)}
                label="Email or phone number"
                placeholder="jane@example.com or +1 555 123 4567"
                helperText="We'll send a recovery code to whichever you enter"
                required
                validation={{
                    patternMismatch:
                        'Enter a valid email address or phone number'
                }}
            />
            {contact && (
                <div className="success" role="status">
                    Recovery code sent to {contact}.
                </div>
            )}
            <button type="submit">Send recovery code</button>
        </Form>
    );
};

export default AccountRecoveryForm;
