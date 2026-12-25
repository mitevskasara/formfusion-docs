import { useState } from 'react';
import { Form, Input, Select, Textarea, rules, useForm } from 'formfusion';

const TIMEZONES = [
    { value: 'Europe/Skopje', label: 'Central European Time' },
    { value: 'Europe/London', label: 'Greenwich Mean Time' },
    { value: 'America/New_York', label: 'Eastern Time' },
    { value: 'Asia/Tokyo', label: 'Japan Standard Time' }
];

const ProfileSettingsForm = () => {
    const [saved, setSaved] = useState(false);
    const config = useForm({
        initialValues: {
            displayName: 'Jane Smith',
            username: 'janesmith',
            website: 'https://janesmith.dev',
            bio: 'Frontend engineer who loves accessible forms.',
            timezone: 'Europe/Skopje'
        },
        onSubmit: () => setSaved(true)
    });

    return (
        <Form config={config} className="form">
            <Input
                id="profile-display-name"
                name="displayName"
                type={rules.charactersRange(2, 40)}
                label="Display name"
                required
            />
            <Input
                id="profile-username"
                name="username"
                type="username"
                label="Username"
                required
            />
            <Input
                id="profile-website"
                name="website"
                type="url"
                label="Website"
                placeholder="https://"
            />
            <Textarea
                id="profile-bio"
                name="bio"
                label="Bio"
                maxLength={160}
                rows={3}
            />
            <p className="hint">Up to 160 characters</p>
            <Select
                id="profile-timezone"
                name="timezone"
                label="Time zone"
                options={TIMEZONES}
                required
            />
            {saved && (
                <div className="success" role="status">
                    Profile saved.
                </div>
            )}
            <div className="actions">
                <button
                    type="button"
                    className="secondary"
                    onClick={() => {
                        config.resetForm();
                        setSaved(false);
                    }}>
                    Reset
                </button>
                <button type="submit">Save changes</button>
            </div>
        </Form>
    );
};

export default ProfileSettingsForm;
