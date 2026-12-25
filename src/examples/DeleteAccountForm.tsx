import { useState } from 'react';
import { Form, Input, Select, Textarea, rules } from 'formfusion';

const REASONS = [
    { value: 'not-using', label: "I don't use it anymore" },
    { value: 'too-expensive', label: "It's too expensive" },
    { value: 'missing-features', label: "It's missing features I need" },
    { value: 'other', label: 'Something else' }
];

const DeleteAccountForm = () => {
    const [deleted, setDeleted] = useState(false);

    return (
        <Form onSubmit={() => setDeleted(true)} className="form">
            <p className="hint">
                This permanently deletes your projects and can&apos;t be undone.
            </p>
            <Select
                id="delete-reason"
                name="reason"
                label="Why are you leaving?"
                options={REASONS}
                required
            />
            <Textarea
                id="delete-feedback"
                name="feedback"
                label="Anything we could have done better? (optional)"
                rows={3}
            />
            <Input
                id="delete-confirm"
                name="confirm"
                type={rules.equals('DELETE')}
                label='Type "DELETE" to confirm'
                autoComplete="off"
                required
                validation={{
                    patternMismatch: 'Type DELETE in capital letters'
                }}
            />
            {deleted && (
                <div className="success" role="status">
                    Your account is scheduled for deletion.
                </div>
            )}
            <button type="submit">Delete my account</button>
        </Form>
    );
};

export default DeleteAccountForm;
