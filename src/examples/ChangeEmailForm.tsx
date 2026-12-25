import { useState } from 'react';
import { Form, Input, rules } from 'formfusion';

const CURRENT_EMAIL = 'jane@example.com';

const ChangeEmailForm = () => {
    const [newEmail, setNewEmail] = useState('');

    return (
        <Form
            onSubmit={(values) => setNewEmail(values.email)}
            validateOnChange
            className="form">
            <p className="hint">Current email: {CURRENT_EMAIL}</p>
            <Input
                id="change-email-new"
                name="email"
                type={rules.notExistIn([CURRENT_EMAIL])}
                inputMode="email"
                label="New email address"
                placeholder="jane.smith@example.com"
                required
                validation={{
                    patternMismatch: 'This is already your email address'
                }}
            />
            <Input
                id="change-email-password"
                name="password"
                type="password"
                label="Confirm with your password"
                autoComplete="current-password"
                required
                validation={{ patternMismatch: 'Enter your current password' }}
            />
            {newEmail && (
                <div className="success" role="status">
                    We sent a confirmation link to {newEmail}.
                </div>
            )}
            <button type="submit">Change email</button>
        </Form>
    );
};

export default ChangeEmailForm;
