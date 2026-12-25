import { useState } from 'react';
import { Form, Input, combine, rules } from 'formfusion';

const CreditCardForm = () => {
    const [paid, setPaid] = useState(false);

    return (
        <Form onSubmit={() => setPaid(true)} validateOnBlur className="form">
            <Input
                id="card-name"
                name="cardholder"
                type={combine.and(rules.alphabetic, rules.minLetters(2))}
                label="Name on card"
                autoComplete="cc-name"
                required
            />
            <Input
                id="card-number"
                name="number"
                type="credit-card-number-space"
                label="Card number"
                placeholder="4242 4242 4242 4242"
                mask="#### #### #### ####"
                inputMode="numeric"
                autoComplete="cc-number"
                required
            />
            <div className="row">
                <Input
                    id="card-expiry"
                    name="expiry"
                    pattern="(0[1-9]|1[0-2])\/\d{2}"
                    label="Expiry (MM/YY)"
                    placeholder="08/29"
                    mask="##/##"
                    inputMode="numeric"
                    autoComplete="cc-exp"
                    required
                    validation={{ patternMismatch: 'Use MM/YY, e.g. 08/29' }}
                />
                <Input
                    id="card-cvc"
                    name="cvc"
                    type="ccv"
                    label="CVC"
                    placeholder="123"
                    inputMode="numeric"
                    autoComplete="cc-csc"
                    maxLength={4}
                    required
                />
            </div>
            {paid && (
                <div className="success" role="status">
                    Payment authorised. Thank you!
                </div>
            )}
            <button type="submit">Pay $49.00</button>
        </Form>
    );
};

export default CreditCardForm;
