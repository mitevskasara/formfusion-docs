import { useState } from 'react';
import { Form, Input, Select, useForm } from 'formfusion';

const NETWORKS = [
    {
        value: 'bitcoin',
        label: 'Bitcoin',
        type: 'btc-address',
        example: 'bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq'
    },
    {
        value: 'ethereum',
        label: 'Ethereum',
        type: 'eth-address',
        example: '0x32be343b94f860124dc4fee278fdcbd38c102d88'
    }
];

const CryptoWalletForm = () => {
    const [saved, setSaved] = useState(false);
    const config = useForm({
        initialValues: { network: 'bitcoin' },
        validateOnChange: true,
        onSubmit: () => setSaved(true)
    });
    const network =
        NETWORKS.find((n) => n.value === config.values.network) ?? NETWORKS[0];

    return (
        <Form config={config} className="form">
            <Input
                id="wallet-label"
                name="label"
                type="alphanumeric"
                label="Wallet nickname"
                placeholder="Cold storage"
                required
            />
            <Select
                id="wallet-network"
                name="network"
                label="Network"
                options={NETWORKS}
                required
            />
            <Input
                key={network.value}
                id="wallet-address"
                name="address"
                type={network.type}
                label={`${network.label} address`}
                placeholder={network.example}
                autoComplete="off"
                spellCheck={false}
                required
                validation={{
                    patternMismatch: `That isn't a valid ${network.label} address`
                }}
            />
            {saved && (
                <div className="success" role="status">
                    Address saved to your address book.
                </div>
            )}
            <button type="submit">Save address</button>
        </Form>
    );
};

export default CryptoWalletForm;
