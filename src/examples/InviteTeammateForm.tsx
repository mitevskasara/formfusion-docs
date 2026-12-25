import { useState } from 'react';
import { Form, Input, Select, rules } from 'formfusion';

const ROLES = [
    { value: 'viewer', label: 'Viewer: can read everything' },
    { value: 'editor', label: 'Editor: can change content' },
    { value: 'admin', label: 'Admin: full access' }
];

const InviteTeammateForm = () => {
    const [invited, setInvited] = useState('');

    return (
        <Form
            onSubmit={(values) => setInvited(values.email)}
            validateOnBlur
            className="form">
            <Input
                id="invite-email"
                name="email"
                type={rules.endsWith('@acme.com')}
                inputMode="email"
                label="Work email"
                placeholder="name@acme.com"
                helperText="Only @acme.com addresses can join this workspace"
                required
                validation={{
                    patternMismatch: 'Use an @acme.com email address'
                }}
            />
            <Select
                id="invite-role"
                name="role"
                label="Role"
                options={ROLES}
                required
                validation="Choose what this teammate can do"
            />
            <Input
                id="invite-message-toggle"
                name="sendWelcome"
                type="checkbox"
                label="Send a welcome email with getting-started tips"
            />
            {invited && (
                <div className="success" role="status">
                    Invitation sent to {invited}.
                </div>
            )}
            <button type="submit">Send invite</button>
        </Form>
    );
};

export default InviteTeammateForm;
