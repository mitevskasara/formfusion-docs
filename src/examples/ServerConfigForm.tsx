import { useState } from 'react';
import { Form, Input, Textarea, combine, rules } from 'formfusion';

const ServerConfigForm = () => {
    const [deployed, setDeployed] = useState(false);

    return (
        <Form
            onSubmit={() => setDeployed(true)}
            validateOnBlur
            className="form">
            <Input
                id="server-hostname"
                name="hostname"
                type="fqdn"
                label="Hostname"
                placeholder="api.example.com"
                spellCheck={false}
                required
                validation={{
                    patternMismatch:
                        'Use a fully qualified domain like api.example.com'
                }}
            />
            <div className="row">
                <Input
                    id="server-ip"
                    name="ip"
                    type={combine.or(rules.ipv4, rules.ipv6)}
                    label="IP address"
                    placeholder="203.0.113.10"
                    required
                    validation={{
                        patternMismatch: 'Enter an IPv4 or IPv6 address'
                    }}
                />
                <Input
                    id="server-port"
                    name="port"
                    type="port"
                    label="SSH port"
                    placeholder="22"
                    inputMode="numeric"
                    required
                />
            </div>
            <Textarea
                id="server-key"
                name="sshKey"
                label="Public SSH key"
                placeholder="ssh-ed25519 AAAAC3Nza… you@laptop"
                rows={3}
                spellCheck={false}
                required
            />
            {deployed && (
                <div className="success" role="status">
                    Server added. Provisioning has started.
                </div>
            )}
            <button type="submit">Add server</button>
        </Form>
    );
};

export default ServerConfigForm;
