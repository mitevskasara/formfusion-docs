import { useState } from 'react';
import { Form, Input, Textarea, rules } from 'formfusion';

const RATINGS = ['1', '2', '3', '4', '5'];

const ProductReviewForm = () => {
    const [rating, setRating] = useState('');

    return (
        <Form
            onSubmit={(values) => setRating(values.rating)}
            validateOnBlur
            className="form">
            <fieldset className="group">
                <legend>Your rating</legend>
                <div className="row">
                    {RATINGS.map((value) => (
                        <Input
                            key={value}
                            id={`review-rating-${value}`}
                            name="rating"
                            type="radio"
                            value={value}
                            label={`${value} ★`}
                            required
                        />
                    ))}
                </div>
            </fieldset>
            <Input
                id="review-title"
                name="title"
                type={rules.charactersRange(5, 60)}
                label="Review title"
                placeholder="Comfortable and well made"
                required
            />
            <Textarea
                id="review-body"
                name="body"
                label="Your review"
                minLength={30}
                rows={4}
                placeholder="What did you like or dislike?"
                required
                validation={{ tooShort: 'Please write at least 30 characters' }}
            />
            <Input
                id="review-recommend"
                name="recommend"
                type="checkbox"
                label="I would recommend this product"
            />
            {rating && (
                <div className="success" role="status">
                    Thanks for your {rating}-star review!
                </div>
            )}
            <button type="submit">Post review</button>
        </Form>
    );
};

export default ProductReviewForm;
