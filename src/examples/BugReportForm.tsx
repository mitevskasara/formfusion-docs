import { useState } from 'react';
import { Form, Input, Select, Textarea } from 'formfusion';

const SEVERITY = [
    { value: 'low', label: 'Low: cosmetic issue' },
    { value: 'medium', label: 'Medium: something is broken' },
    { value: 'high', label: 'High: blocks my work' },
    { value: 'critical', label: 'Critical: data loss or security' }
];
const BROWSERS = [
    { value: 'chrome', label: 'Chrome' },
    { value: 'firefox', label: 'Firefox' },
    { value: 'safari', label: 'Safari' },
    { value: 'edge', label: 'Edge' }
];

const BugReportForm = () => {
    const [reported, setReported] = useState(false);

    return (
        <Form
            onSubmit={() => setReported(true)}
            validateOnBlur
            className="form">
            <Input
                id="bug-title"
                name="title"
                type="text"
                label="Summary"
                placeholder="Save button does nothing on the settings page"
                minLength={10}
                required
            />
            <Select
                id="bug-severity"
                name="severity"
                label="Severity"
                options={SEVERITY}
                required
            />
            <Input
                id="bug-url"
                name="url"
                type="url"
                label="Page where it happened"
                placeholder="https://app.example.com/settings"
            />
            <Select
                id="bug-browsers"
                name="browsers"
                label="Browsers affected"
                options={BROWSERS}
                multiple
                required
            />
            <Textarea
                id="bug-steps"
                name="steps"
                label="Steps to reproduce"
                placeholder={
                    '1. Open settings\n2. Change your name\n3. Click Save'
                }
                minLength={20}
                rows={4}
                required
            />
            {reported && (
                <div className="success" role="status">
                    Bug reported. Thanks for helping us improve!
                </div>
            )}
            <button type="submit">Report bug</button>
        </Form>
    );
};

export default BugReportForm;
