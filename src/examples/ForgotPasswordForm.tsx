import { useState } from 'react';
import { Form, Input } from 'formfusion';

const ForgotPasswordForm = () => {
    const [sentTo, setSentTo] = useState('');

    return (
        <Form
            onSubmit={(values) => setSentTo(values.email)}
            validateOnBlur
            className="form">
            <p className="hint">
                Enter the email you signed up with and we&apos;ll send you a
                reset link.
            </p>
            <Input
                id="forgot-email"
                name="email"
                type="email"
                label="Email address"
                placeholder="jane@example.com"
                autoComplete="email"
                required
                validation={{
                    valueMissing: 'We need your email to send the link',
                    typeMismatch: 'That email address looks incomplete'
                }}
            />
            {sentTo && (
                <div className="success" role="status">
                    Check {sentTo} for a reset link.
                </div>
            )}
            <button type="submit">Send reset link</button>
        </Form>
    );
};

export default ForgotPasswordForm;
