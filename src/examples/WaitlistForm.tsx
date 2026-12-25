import { RefObject, useRef, useState } from 'react';
import { useConnect, useForm, rules } from 'formfusion';

const WaitlistForm = () => {
    const formRef = useRef<HTMLFormElement>(null);
    const [joined, setJoined] = useState(false);
    const config = useForm({
        formRef,
        initialValues: { email: '', referral: '' }
    });

    const connect = {
        ...config,
        validateOnBlur: true,
        controlled: true,
        onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
            config.setFieldValue(e.target.name, e.target.value)
    };

    const { ref: emailRef, ...emailProps } = useConnect(
        connect,
        'email',
        { valueMissing: 'Your email is required to join' },
        { name: 'email', id: 'waitlist-email', required: true }
    );
    const { ref: referralRef, ...referralProps } = useConnect(
        connect,
        'text',
        { patternMismatch: 'Codes look like FF-1234' },
        {
            name: 'referral',
            id: 'waitlist-referral',
            pattern: rules.startsWith('FF-')
        }
    );

    return (
        <form
            ref={formRef}
            className="form"
            onSubmit={(e) => {
                e.preventDefault();
                if (formRef.current?.checkValidity()) setJoined(true);
            }}>
            <label htmlFor="waitlist-email">Email address</label>
            <input
                {...emailProps}
                ref={emailRef as RefObject<HTMLInputElement>}
                value={config.values.email}
                placeholder="jane@example.com"
            />
            <span id="FormFusion-waitlist-email-error" aria-live="polite">
                {config.errors.email}
            </span>
            <label htmlFor="waitlist-referral">Referral code (optional)</label>
            <input
                {...referralProps}
                ref={referralRef as RefObject<HTMLInputElement>}
                value={config.values.referral}
                placeholder="FF-1234"
            />
            <span id="FormFusion-waitlist-referral-error" aria-live="polite">
                {config.errors.referral}
            </span>
            {joined && (
                <div className="success" role="status">
                    You&apos;re on the list!
                </div>
            )}
            <button type="submit">Join the waitlist</button>
        </form>
    );
};

export default WaitlistForm;
