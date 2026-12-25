import { useState } from 'react';
import {
    Form,
    Input,
    Select,
    useForm,
    useFormState,
    FormConfig
} from 'formfusion';

const RADII = [
    { value: '0', label: 'Square' },
    { value: '8', label: 'Rounded' },
    { value: '999', label: 'Pill' }
];
const HEX = /^#?([0-9A-F]{3}|[0-9A-F]{6})$/;

const Preview = ({ form }: { form: FormConfig }) => {
    const brand = useFormState(form, (state) => state.values.brand);
    const radius = useFormState(form, (state) => state.values.radius);
    const color = HEX.test(brand) ? `#${brand.replace('#', '')}` : undefined;

    return (
        <button
            type="button"
            className="secondary"
            style={{
                backgroundColor: color,
                borderColor: color,
                borderRadius: `${radius}px`
            }}>
            Button preview
        </button>
    );
};

const ColorThemeForm = () => {
    const [saved, setSaved] = useState(false);
    const config = useForm({
        initialValues: { brand: '#4F46E5', radius: '8' },
        validateOnChange: true,
        onSubmit: () => setSaved(true)
    });

    return (
        <Form config={config} className="form">
            <Input
                id="theme-brand"
                name="brand"
                type="hex-color"
                label="Brand color"
                placeholder="#4F46E5"
                helperText="A hex color in capital letters, e.g. #4F46E5"
                required
            />
            <Select
                id="theme-radius"
                name="radius"
                label="Corner style"
                options={RADII}
                required
            />
            <Preview form={config} />
            {saved && (
                <div className="success" role="status">
                    Theme saved.
                </div>
            )}
            <button type="submit">Save theme</button>
        </Form>
    );
};

export default ColorThemeForm;
