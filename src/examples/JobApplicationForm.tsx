import { useState } from 'react';
import { Form, Input, Select, Textarea, rules } from 'formfusion';

const ROLES = [
    { value: 'frontend', label: 'Frontend Engineer' },
    { value: 'designer', label: 'Product Designer' },
    { value: 'pm', label: 'Product Manager' }
];

const JobApplicationForm = () => {
    const [applied, setApplied] = useState(false);

    return (
        <Form onSubmit={() => setApplied(true)} validateOnBlur className="form">
            <Select
                id="job-role"
                name="role"
                label="Position"
                options={ROLES}
                required
            />
            <Input
                id="job-name"
                name="name"
                type="text"
                label="Full name"
                autoComplete="name"
                required
            />
            <Input
                id="job-email"
                name="email"
                type="email"
                label="Email address"
                autoComplete="email"
                required
            />
            <Input
                id="job-linkedin"
                name="linkedin"
                type={rules.startsWith('https://www.linkedin.com/in/')}
                label="LinkedIn profile"
                placeholder="https://www.linkedin.com/in/janesmith"
                validation={{
                    patternMismatch:
                        'Paste your profile URL, starting with https://www.linkedin.com/in/'
                }}
            />
            <Input
                id="job-cv"
                name="cv"
                type="file"
                accept=".pdf"
                label="CV (PDF)"
                required
            />
            <Textarea
                id="job-cover"
                name="cover"
                label="Why do you want to join us?"
                minLength={100}
                maxLength={1500}
                rows={4}
                required
                validation={{
                    tooShort: 'Tell us a bit more: at least 100 characters'
                }}
            />
            {applied && (
                <div className="success" role="status">
                    Application sent. Good luck!
                </div>
            )}
            <button type="submit">Submit application</button>
        </Form>
    );
};

export default JobApplicationForm;
