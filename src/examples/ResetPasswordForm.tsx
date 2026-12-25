import { useState } from 'react';
import { Form, Input, rules, useForm } from 'formfusion';

const ResetPasswordForm = () => {
    const [done, setDone] = useState(false);
    const config = useForm({
        initialValues: { password: '', confirm: '' },
        validateOnChange: true,
        onSubmit: () => setDone(true)
    });
    const password = config.values.password ?? '';

    return (
        <Form config={config} className="form">
            <Input
                id="reset-password"
                name="password"
                type="password"
                label="New password"
                autoComplete="new-password"
                helperText="At least 8 characters with upper and lower case letters, a number and a symbol"
                required
            />
            <Input
                key={password}
                id="reset-confirm"
                name="confirm"
                type={rules.equals(password)}
                label="Confirm new password"
                autoComplete="new-password"
                required
                validation={{ patternMismatch: "The passwords don't match" }}
            />
            {done && (
                <div className="success" role="status">
                    Password updated. You can sign in now.
                </div>
            )}
            <button type="submit">Update password</button>
        </Form>
    );
};

export default ResetPasswordForm;
