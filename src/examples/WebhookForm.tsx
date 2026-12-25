import { useState } from 'react';
import { Form, Input, Select, combine, rules } from 'formfusion';

const EVENTS = [
    { value: 'order.created', label: 'order.created' },
    { value: 'order.paid', label: 'order.paid' },
    { value: 'order.refunded', label: 'order.refunded' },
    { value: 'customer.created', label: 'customer.created' }
];

const WebhookForm = () => {
    const [saved, setSaved] = useState(false);

    return (
        <Form onSubmit={() => setSaved(true)} validateOnChange className="form">
            <Input
                id="webhook-url"
                name="url"
                type={combine.and(rules.url, rules.startsWith('https://'))}
                label="Endpoint URL"
                placeholder="https://api.example.com/webhooks"
                required
                validation={{
                    patternMismatch: 'Webhooks must use an https:// URL'
                }}
            />
            <Select
                id="webhook-events"
                name="events"
                label="Events to send"
                options={EVENTS}
                multiple
                required
                validation="Select at least one event"
            />
            <Input
                id="webhook-secret"
                name="secret"
                type={combine.and(rules.alphanumeric, rules.minCharacters(32))}
                label="Signing secret"
                helperText="At least 32 letters and numbers, used to verify requests"
                autoComplete="off"
                spellCheck={false}
                required
            />
            <Input
                id="webhook-active"
                name="active"
                type="checkbox"
                label="Enable this webhook"
                defaultChecked
            />
            {saved && (
                <div className="success" role="status">
                    Webhook saved. A test event is on its way.
                </div>
            )}
            <button type="submit">Save webhook</button>
        </Form>
    );
};

export default WebhookForm;
