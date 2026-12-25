import { useState } from 'react';
import { Form, Input, combine, rules } from 'formfusion';

const TwoFactorForm = () => {
    const [verified, setVerified] = useState(false);

    return (
        <Form
            onSubmit={() => setVerified(true)}
            validateOnChange
            className="form">
            <p className="hint">
                Enter the 6-digit code from your authenticator app.
            </p>
            <Input
                id="two-factor-code"
                name="code"
                type={combine.and(rules.numeric, rules.length(6))}
                label="Verification code"
                placeholder="123456"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                required
                validation={{
                    patternMismatch: 'The code is exactly 6 digits',
                    valueMissing: 'Enter the code to continue'
                }}
            />
            <Input
                id="two-factor-remember"
                name="remember"
                type="checkbox"
                label="Trust this device for 30 days"
            />
            {verified && (
                <div className="success" role="status">
                    Verified. Redirecting to your dashboard.
                </div>
            )}
            <button type="submit">Verify</button>
        </Form>
    );
};

export default TwoFactorForm;
