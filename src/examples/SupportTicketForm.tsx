import { useState } from 'react';
import { Form, Input, Textarea } from 'formfusion';

const PRIORITIES = ['Low', 'Normal', 'Urgent'];

const SupportTicketForm = () => {
    const [ticket, setTicket] = useState('');

    return (
        <Form
            onSubmit={() =>
                setTicket(`#${Math.floor(Math.random() * 90000) + 10000}`)
            }
            validateOnBlur
            className="form">
            <Input
                id="ticket-email"
                name="email"
                type="email"
                label="Your email"
                required
            />
            <Input
                id="ticket-account"
                name="account"
                type="uuid"
                label="Account ID (optional)"
                placeholder="123e4567-e89b-12d3-a456-426614174000"
                helperText="Find it under Settings → Account"
            />
            <fieldset className="group">
                <legend>Priority</legend>
                {PRIORITIES.map((priority) => (
                    <Input
                        key={priority}
                        id={`ticket-priority-${priority.toLowerCase()}`}
                        name="priority"
                        type="radio"
                        value={priority.toLowerCase()}
                        label={priority}
                        required
                    />
                ))}
            </fieldset>
            <Input
                id="ticket-subject"
                name="subject"
                type="text"
                label="Subject"
                required
            />
            <Textarea
                id="ticket-description"
                name="description"
                label="Describe the problem"
                rows={4}
                minLength={20}
                required
            />
            <div className="success" role="status">
                {ticket && (
                    <>
                        Ticket {ticket} opened. We usually reply within a few
                        hours.
                    </>
                )}
            </div>
            <button type="submit">Open ticket</button>
        </Form>
    );
};

export default SupportTicketForm;
