import React, { useEffect, useState } from 'react';
import { StacksProvider, useStacks } from '../hooks/useStacks';

const WalletConnect: React.FC = () => {
    const { connect, disconnect, address, isConnected } = useStacks();
    const [loading, setLoading] = useState(false);

    const handleConnect = async () => {
        setLoading(true);
        await connect();
        setLoading(false);
    };

    const handleDisconnect = async () => {
        setLoading(true);
        await disconnect();
        setLoading(false);
    };

    return (
        <div className="wallet-connect">
            {isConnected ? (
                <div>
                    <p>Connected: {address}</p>
                    <button onClick={handleDisconnect} disabled={loading}>
                        {loading ? 'Disconnecting...' : 'Disconnect Wallet'}
                    </button>
                </div>
            ) : (
                <button onClick={handleConnect} disabled={loading}>
                    {loading ? 'Connecting...' : 'Connect Wallet'}
                </button>
            )}
        </div>
    );
};

export default WalletConnect;