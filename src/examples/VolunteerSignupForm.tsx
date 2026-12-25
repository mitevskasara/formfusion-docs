import { useState } from 'react';
import { Form, Input, Select, Textarea } from 'formfusion';

const DAYS = [
    { value: 'weekday-mornings', label: 'Weekday mornings' },
    { value: 'weekday-evenings', label: 'Weekday evenings' },
    { value: 'weekends', label: 'Weekends' }
];
const SKILLS = [
    { value: 'teaching', label: 'Teaching and tutoring' },
    { value: 'cooking', label: 'Cooking' },
    { value: 'driving', label: 'Driving' },
    { value: 'events', label: 'Event support' }
];

const VolunteerSignupForm = () => {
    const [thanks, setThanks] = useState(false);

    return (
        <Form onSubmit={() => setThanks(true)} validateOnBlur className="form">
            <Input
                id="volunteer-name"
                name="name"
                type="text"
                label="Full name"
                required
            />
            <Input
                id="volunteer-email"
                name="email"
                type="email"
                label="Email address"
                required
            />
            <Input
                id="volunteer-age"
                name="age"
                type="number"
                min={16}
                label="Age"
                required
                validation={{
                    rangeUnderflow: 'Volunteers need to be 16 or older'
                }}
            />
            <Select
                id="volunteer-availability"
                name="availability"
                label="When are you available?"
                options={DAYS}
                multiple
                required
            />
            <Select
                id="volunteer-skills"
                name="skills"
                label="Skills you can offer"
                options={SKILLS}
                multiple
            />
            <Textarea
                id="volunteer-motivation"
                name="motivation"
                label="Why would you like to volunteer?"
                rows={3}
            />
            {thanks && (
                <div className="success" role="status">
                    Thank you! Our coordinator will be in touch.
                </div>
            )}
            <button type="submit">Sign up to volunteer</button>
        </Form>
    );
};

export default VolunteerSignupForm;
