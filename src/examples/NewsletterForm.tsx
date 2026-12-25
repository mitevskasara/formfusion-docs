import { useState } from 'react';
import { Form, Input, Select } from 'formfusion';

const TOPICS = [
    { value: 'product', label: 'Product updates' },
    { value: 'tutorials', label: 'Tutorials' },
    { value: 'events', label: 'Events and webinars' },
    { value: 'offers', label: 'Special offers' }
];

const NewsletterForm = () => {
    const [topics, setTopics] = useState<string[] | null>(null);

    return (
        <Form
            onSubmit={(values) => setTopics(values.topics)}
            validateOnBlur
            className="form">
            <Input
                id="newsletter-email"
                name="email"
                type="email"
                label="Email address"
                placeholder="jane@example.com"
                required
            />
            <Select
                id="newsletter-topics"
                name="topics"
                label="What would you like to hear about?"
                options={TOPICS}
                multiple
                required
                validation="Pick at least one topic"
            />
            <Input
                id="newsletter-consent"
                name="consent"
                type="checkbox"
                label="I agree to receive emails and can unsubscribe at any time"
                required
                validation={{ valueMissing: 'Please confirm to subscribe' }}
            />
            <div className="success" role="status">
                {topics && (
                    <>
                        Subscribed to {topics.length} topic
                        {topics.length === 1 ? '' : 's'}.
                    </>
                )}
            </div>
            <button type="submit">Subscribe</button>
        </Form>
    );
};

export default NewsletterForm;
