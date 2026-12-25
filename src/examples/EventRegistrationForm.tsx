import { useState } from 'react';
import { Form, Input, Select } from 'formfusion';

const TICKETS = [
    { value: 'standard', label: 'Standard ($199)' },
    { value: 'vip', label: 'VIP with workshops ($349)' },
    { value: 'student', label: 'Student ($49)' }
];
const DIETARY = [
    { value: 'vegetarian', label: 'Vegetarian' },
    { value: 'vegan', label: 'Vegan' },
    { value: 'gluten-free', label: 'Gluten-free' },
    { value: 'halal', label: 'Halal' }
];
const SIZES = [
    { value: 's', label: 'S' },
    { value: 'm', label: 'M' },
    { value: 'l', label: 'L' },
    { value: 'xl', label: 'XL' }
];

const EventRegistrationForm = () => {
    const [registered, setRegistered] = useState(false);

    return (
        <Form
            onSubmit={() => setRegistered(true)}
            validateOnBlur
            className="form">
            <Input
                id="event-name"
                name="name"
                type="text"
                label="Full name (for your badge)"
                maxLength={30}
                required
            />
            <Input
                id="event-email"
                name="email"
                type="email"
                label="Email address"
                required
            />
            <fieldset className="group">
                <legend>Ticket</legend>
                {TICKETS.map((ticket) => (
                    <Input
                        key={ticket.value}
                        id={`event-ticket-${ticket.value}`}
                        name="ticket"
                        type="radio"
                        value={ticket.value}
                        label={ticket.label}
                        required
                    />
                ))}
            </fieldset>
            <div className="row">
                <Select
                    id="event-dietary"
                    name="dietary"
                    label="Dietary needs"
                    placeholder="None"
                    options={DIETARY}
                    multiple
                />
                <Select
                    id="event-shirt"
                    name="shirt"
                    label="T-shirt size"
                    options={SIZES}
                    required
                />
            </div>
            {registered && (
                <div className="success" role="status">
                    You&apos;re registered. See you there!
                </div>
            )}
            <button type="submit">Register</button>
        </Form>
    );
};

export default EventRegistrationForm;
