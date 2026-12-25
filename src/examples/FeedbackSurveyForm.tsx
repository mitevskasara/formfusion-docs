import { useState } from 'react';
import { Form, Input, Textarea, useForm } from 'formfusion';

const SCORES = Array.from({ length: 11 }, (_, i) => String(i));

const FeedbackSurveyForm = () => {
    const [sent, setSent] = useState(false);
    const config = useForm({
        initialValues: { score: '' },
        onSubmit: () => setSent(true)
    });
    const score = Number(config.values.score);
    const followUp =
        config.values.score === ''
            ? 'Anything else you want to share?'
            : score >= 9
            ? 'What do you love most?'
            : score >= 7
            ? 'What would make it a 10?'
            : 'What disappointed you?';

    return (
        <Form config={config} className="form">
            <fieldset className="group">
                <legend>
                    How likely are you to recommend us to a friend? (0 to 10)
                </legend>
                <div className="row">
                    {SCORES.map((value) => (
                        <Input
                            key={value}
                            id={`survey-score-${value}`}
                            name="score"
                            type="radio"
                            value={value}
                            label={value}
                            required
                        />
                    ))}
                </div>
            </fieldset>
            <Textarea
                key={followUp}
                id="survey-comment"
                name="comment"
                label={followUp}
                rows={3}
            />
            <Input
                id="survey-contact"
                name="contact"
                type="checkbox"
                label="You can contact me about my answers"
            />
            {sent && (
                <div className="success" role="status">
                    Thank you for your feedback!
                </div>
            )}
            <button type="submit">Send feedback</button>
        </Form>
    );
};

export default FeedbackSurveyForm;
