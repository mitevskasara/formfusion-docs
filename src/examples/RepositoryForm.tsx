import { useState } from 'react';
import { Form, Input, Select, Textarea, combine, rules } from 'formfusion';

const LICENSES = [
    { value: 'mit', label: 'MIT' },
    { value: 'apache-2.0', label: 'Apache 2.0' },
    { value: 'gpl-3.0', label: 'GPL 3.0' },
    { value: 'none', label: 'No license' }
];

const RepositoryForm = () => {
    const [created, setCreated] = useState('');

    return (
        <Form
            onSubmit={(values) => setCreated(values.name)}
            validateOnChange
            className="form">
            <Input
                id="repo-name"
                name="name"
                type={combine.and(
                    '[a-z0-9._\\-]{1,100}',
                    rules.notExistIn(['admin', 'settings', 'new'])
                )}
                label="Repository name"
                placeholder="my-awesome-project"
                helperText="Lowercase letters, numbers, dots, dashes and underscores"
                spellCheck={false}
                required
                validation={{
                    patternMismatch:
                        'Use lowercase letters, numbers, . - _ and avoid reserved names'
                }}
            />
            <Textarea
                id="repo-description"
                name="description"
                label="Description (optional)"
                maxLength={350}
                rows={2}
            />
            <fieldset className="group">
                <legend>Visibility</legend>
                <Input
                    id="repo-public"
                    name="visibility"
                    type="radio"
                    value="public"
                    label="Public: anyone can see it"
                    required
                />
                <Input
                    id="repo-private"
                    name="visibility"
                    type="radio"
                    value="private"
                    label="Private: only people you invite"
                    required
                />
            </fieldset>
            <Select
                id="repo-license"
                name="license"
                label="License"
                options={LICENSES}
                required
            />
            {created && (
                <div className="success" role="status">
                    Repository {created} created.
                </div>
            )}
            <button type="submit">Create repository</button>
        </Form>
    );
};

export default RepositoryForm;
