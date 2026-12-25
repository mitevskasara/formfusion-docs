import { useEffect, useState } from 'react';
import { Form, Input, Select, Textarea } from 'formfusion';

/** Formats a date as YYYY-MM-DD in the visitor's timezone, the format date inputs expect. */
const toLocalDate = (date: Date) =>
    [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, '0'),
        String(date.getDate()).padStart(2, '0')
    ].join('-');

const SERVICES = [
    { value: 'haircut', label: 'Haircut (30 min)' },
    { value: 'color', label: 'Color (90 min)' },
    { value: 'beard', label: 'Beard trim (15 min)' }
];

const AppointmentBookingForm = () => {
    const [today, setToday] = useState<string>();
    const [booked, setBooked] = useState(false);

    useEffect(() => setToday(toLocalDate(new Date())), []);

    return (
        <Form onSubmit={() => setBooked(true)} validateOnBlur className="form">
            <Select
                id="appointment-service"
                name="service"
                label="Service"
                options={SERVICES}
                required
            />
            <div className="row">
                <Input
                    id="appointment-date"
                    name="date"
                    type="date"
                    min={today}
                    label="Date"
                    required
                />
                <Input
                    id="appointment-time"
                    name="time"
                    type="time"
                    min="09:00"
                    max="18:00"
                    step={1800}
                    label="Time"
                    required
                    validation={{
                        rangeUnderflow: 'We open at 09:00',
                        rangeOverflow: 'The last appointment is at 18:00',
                        stepMismatch:
                            'Appointments start on the hour or half hour'
                    }}
                />
            </div>
            <Input
                id="appointment-name"
                name="name"
                type="text"
                label="Name"
                autoComplete="name"
                required
            />
            <Input
                id="appointment-phone"
                name="phone"
                type="tel"
                label="Phone number"
                autoComplete="tel"
                required
            />
            <Textarea
                id="appointment-notes"
                name="notes"
                label="Anything we should know?"
                rows={2}
            />
            <div className="success" role="status">
                {booked && (
                    <>Appointment confirmed. We&apos;ll text you a reminder.</>
                )}
            </div>
            <button type="submit">Book appointment</button>
        </Form>
    );
};

export default AppointmentBookingForm;
