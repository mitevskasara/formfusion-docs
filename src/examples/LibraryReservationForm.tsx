import { useState } from 'react';
import { Form, Input, Select, combine, rules } from 'formfusion';

const BRANCHES = [
    { value: 'central', label: 'Central library' },
    { value: 'north', label: 'North branch' },
    { value: 'riverside', label: 'Riverside branch' }
];

const LibraryReservationForm = () => {
    const [reserved, setReserved] = useState('');

    return (
        <Form
            onSubmit={(values) => setReserved(values.isbn)}
            validateOnBlur
            className="form">
            <Input
                id="library-card"
                name="card"
                type={combine.and(rules.numeric, rules.length(10))}
                label="Library card number"
                placeholder="2100045678"
                inputMode="numeric"
                maxLength={10}
                required
                validation={{
                    patternMismatch: 'Your card number has 10 digits'
                }}
            />
            <Input
                id="library-isbn"
                name="isbn"
                type={combine.or(rules.isbn13, rules.isbn10)}
                label="ISBN"
                placeholder="978-0-306-40615-7"
                helperText="ISBN-10 or ISBN-13, with or without dashes"
                required
                validation={{
                    patternMismatch: "That doesn't look like an ISBN"
                }}
            />
            <Select
                id="library-branch"
                name="branch"
                label="Pick-up branch"
                options={BRANCHES}
                required
            />
            <div className="success" role="status">
                {reserved && (
                    <>Reserved. We&apos;ll email you when it&apos;s ready.</>
                )}
            </div>
            <button type="submit">Reserve book</button>
        </Form>
    );
};

export default LibraryReservationForm;
