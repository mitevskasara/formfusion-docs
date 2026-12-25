import { useEffect, useState } from 'react';
import { Form, Input, Select, useForm } from 'formfusion';

/** Formats a date as YYYY-MM-DD in the visitor's timezone, the format date inputs expect. */
const toLocalDate = (date: Date) =>
    [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, '0'),
        String(date.getDate()).padStart(2, '0')
    ].join('-');

const ROOMS = [
    { value: 'standard', label: 'Standard room' },
    { value: 'deluxe', label: 'Deluxe room' },
    { value: 'suite', label: 'Suite' }
];

const HotelBookingForm = () => {
    const [today, setToday] = useState<string>();
    const [booked, setBooked] = useState(false);
    const config = useForm({
        initialValues: { checkIn: '', guests: '2' },
        validateOnChange: true,
        onSubmit: () => setBooked(true)
    });

    useEffect(() => setToday(toLocalDate(new Date())), []);

    return (
        <Form config={config} className="form">
            <div className="row">
                <Input
                    id="hotel-check-in"
                    name="checkIn"
                    type="date"
                    min={today}
                    label="Check-in"
                    required
                />
                <Input
                    id="hotel-check-out"
                    name="checkOut"
                    type="date"
                    min={config.values.checkIn || today}
                    label="Check-out"
                    required
                    validation={{
                        rangeUnderflow: 'Check-out has to be after check-in'
                    }}
                />
            </div>
            <div className="row">
                <Input
                    id="hotel-guests"
                    name="guests"
                    type="number"
                    min={1}
                    max={6}
                    label="Guests"
                    required
                />
                <Select
                    id="hotel-room"
                    name="room"
                    label="Room type"
                    options={ROOMS}
                    required
                />
            </div>
            <Input
                id="hotel-email"
                name="email"
                type="email"
                label="Email for the confirmation"
                required
            />
            <div className="success" role="status">
                {booked && <>Room reserved. Confirmation sent.</>}
            </div>
            <button type="submit">Check availability</button>
        </Form>
    );
};

export default HotelBookingForm;
