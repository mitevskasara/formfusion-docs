import { useEffect, useState } from 'react';
import { Form, Input, Select, Textarea } from 'formfusion';

/** Formats a date as YYYY-MM-DD in the visitor's timezone, the format date inputs expect. */
const toLocalDate = (date: Date) =>
    [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, '0'),
        String(date.getDate()).padStart(2, '0')
    ].join('-');

const INSURERS = [
    { value: 'none', label: 'No insurance' },
    { value: 'aetna', label: 'Aetna' },
    { value: 'cigna', label: 'Cigna' },
    { value: 'other', label: 'Other' }
];

const PatientIntakeForm = () => {
    const [today, setToday] = useState<string>();
    const [saved, setSaved] = useState(false);

    useEffect(() => setToday(toLocalDate(new Date())), []);

    return (
        <Form onSubmit={() => setSaved(true)} validateOnBlur className="form">
            <div className="row">
                <Input
                    id="patient-first"
                    name="firstName"
                    type="alphabetic"
                    label="First name"
                    autoComplete="given-name"
                    required
                />
                <Input
                    id="patient-last"
                    name="lastName"
                    type="alphabetic"
                    label="Last name"
                    autoComplete="family-name"
                    required
                />
            </div>
            <Input
                id="patient-dob"
                name="dob"
                type="date"
                max={today}
                label="Date of birth"
                autoComplete="bday"
                required
            />
            <Select
                id="patient-insurer"
                name="insurer"
                label="Insurance provider"
                options={INSURERS}
                required
            />
            <Textarea
                id="patient-allergies"
                name="allergies"
                label="Allergies and current medication"
                placeholder="Write 'none' if not applicable"
                rows={3}
                required
            />
            <Input
                id="patient-emergency-phone"
                name="emergencyPhone"
                type="tel"
                label="Emergency contact phone"
                required
            />
            <Input
                id="patient-consent"
                name="consent"
                type="checkbox"
                label="I confirm this information is accurate"
                required
            />
            <div className="success" role="status">
                {saved && (
                    <>Thanks. Your doctor will review this before your visit.</>
                )}
            </div>
            <button type="submit">Submit intake form</button>
        </Form>
    );
};

export default PatientIntakeForm;
