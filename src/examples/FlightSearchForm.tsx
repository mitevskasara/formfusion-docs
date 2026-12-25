import { useState } from 'react';
import { Form, Input, Select, combine, rules, useForm } from 'formfusion';

const CABINS = [
    { value: 'economy', label: 'Economy' },
    { value: 'premium', label: 'Premium economy' },
    { value: 'business', label: 'Business' }
];

const airportCode = combine.and(rules.uppercase, rules.length(3));

const FlightSearchForm = () => {
    const [route, setRoute] = useState('');
    const config = useForm({
        initialValues: { from: '', to: '', passengers: '1' },
        validateOnChange: true,
        onSubmit: (values) => setRoute(`${values.from} → ${values.to}`)
    });
    const from = config.values.from ?? '';

    return (
        <Form config={config} className="form">
            <div className="row">
                <Input
                    id="flight-from"
                    name="from"
                    type={airportCode}
                    label="From"
                    placeholder="SKP"
                    maxLength={3}
                    required
                    validation={{
                        patternMismatch: 'Use a 3-letter airport code, e.g. SKP'
                    }}
                />
                <Input
                    key={from}
                    id="flight-to"
                    name="to"
                    type={combine.and(
                        ...airportCode.patterns,
                        rules.notExistIn([from])
                    )}
                    label="To"
                    placeholder="LHR"
                    maxLength={3}
                    required
                    validation={{
                        patternMismatch:
                            'Use a 3-letter airport code different from the departure'
                    }}
                />
            </div>
            <div className="row">
                <Input
                    id="flight-passengers"
                    name="passengers"
                    type="number"
                    min={1}
                    max={9}
                    label="Passengers"
                    required
                />
                <Select
                    id="flight-cabin"
                    name="cabin"
                    label="Cabin"
                    options={CABINS}
                    required
                />
            </div>
            {route && (
                <div className="success" role="status">
                    Searching flights {route}…
                </div>
            )}
            <button type="submit">Search flights</button>
        </Form>
    );
};

export default FlightSearchForm;
