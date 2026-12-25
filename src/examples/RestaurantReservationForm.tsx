import { useEffect, useState } from 'react';
import { Form, Input, Textarea } from 'formfusion';

/** Formats a date as YYYY-MM-DD in the visitor's timezone, the format date inputs expect. */
const toLocalDate = (date: Date) =>
    [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, '0'),
        String(date.getDate()).padStart(2, '0')
    ].join('-');

const RestaurantReservationForm = () => {
    const [today, setToday] = useState<string>();
    const [reserved, setReserved] = useState('');

    useEffect(() => setToday(toLocalDate(new Date())), []);

    return (
        <Form
            onSubmit={(values) =>
                setReserved(`${values.date} at ${values.time}`)
            }
            validateOnBlur
            className="form">
            <div className="row">
                <Input
                    id="restaurant-date"
                    name="date"
                    type="date"
                    min={today}
                    label="Date"
                    required
                />
                <Input
                    id="restaurant-time"
                    name="time"
                    type="time"
                    min="17:00"
                    max="22:00"
                    step={900}
                    label="Time"
                    required
                    validation={{
                        rangeUnderflow: 'We open for dinner at 17:00',
                        rangeOverflow: 'The last seating is at 22:00',
                        stepMismatch: 'Choose a time in 15-minute steps'
                    }}
                />
            </div>
            <Input
                id="restaurant-party"
                name="party"
                type="number"
                min={1}
                max={12}
                label="Party size"
                required
                validation={{
                    rangeOverflow: 'For more than 12 guests, please call us'
                }}
            />
            <Input
                id="restaurant-phone"
                name="phone"
                type="tel"
                label="Phone number"
                placeholder="+1 555 123 4567"
                required
            />
            <Textarea
                id="restaurant-requests"
                name="requests"
                label="Special requests"
                placeholder="Allergies, high chair, anniversary…"
                rows={2}
            />
            <div className="success" role="status">
                {reserved && <>Table booked for {reserved}.</>}
            </div>
            <button type="submit">Book a table</button>
        </Form>
    );
};

export default RestaurantReservationForm;
