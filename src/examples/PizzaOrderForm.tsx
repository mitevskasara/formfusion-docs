import { useState } from 'react';
import { Form, Input, useForm, useFormState, FormConfig } from 'formfusion';

const SIZES = [
    { value: 'small', label: 'Small', price: 9 },
    { value: 'medium', label: 'Medium', price: 12 },
    { value: 'large', label: 'Large', price: 15 }
];
const TOPPINGS = [
    { value: 'mushrooms', label: 'Mushrooms' },
    { value: 'olives', label: 'Olives' },
    { value: 'peppers', label: 'Peppers' },
    { value: 'cheese', label: 'Extra cheese' }
];
const TOPPING_PRICE = 1.5;

const Total = ({ form }: { form: FormConfig }) => {
    const size = useFormState(form, (state) => state.values.size);
    const quantity = useFormState(form, (state) => state.values.quantity);
    const toppingCount = useFormState(
        form,
        (state) =>
            TOPPINGS.filter(
                (topping) => state.values[`topping-${topping.value}`]
            ).length
    );
    const base = SIZES.find((s) => s.value === size)?.price ?? 0;
    const total =
        (base + toppingCount * TOPPING_PRICE) * (Number(quantity) || 0);

    return (
        <p className="meta" aria-live="polite">
            <span>Total</span>
            <strong>${total.toFixed(2)}</strong>
        </p>
    );
};

const PizzaOrderForm = () => {
    const [ordered, setOrdered] = useState(false);
    const config = useForm({
        initialValues: { size: 'medium', quantity: '1' },
        onSubmit: () => setOrdered(true)
    });

    return (
        <Form config={config} className="form">
            <fieldset className="group">
                <legend>Size</legend>
                {SIZES.map((size) => (
                    <Input
                        key={size.value}
                        id={`pizza-size-${size.value}`}
                        name="size"
                        type="radio"
                        value={size.value}
                        label={`${size.label} ($${size.price})`}
                        required
                    />
                ))}
            </fieldset>
            <fieldset className="group">
                <legend>Toppings (${TOPPING_PRICE.toFixed(2)} each)</legend>
                {TOPPINGS.map((topping) => (
                    <Input
                        key={topping.value}
                        id={`pizza-topping-${topping.value}`}
                        name={`topping-${topping.value}`}
                        type="checkbox"
                        label={topping.label}
                    />
                ))}
            </fieldset>
            <Input
                id="pizza-quantity"
                name="quantity"
                type="number"
                min={1}
                max={10}
                label="Quantity"
                required
            />
            <Total form={config} />
            {ordered && (
                <div className="success" role="status">
                    Order placed. Ready in 25 minutes!
                </div>
            )}
            <button type="submit">Place order</button>
        </Form>
    );
};

export default PizzaOrderForm;
