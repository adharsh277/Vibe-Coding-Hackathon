import { useEffect, useState } from 'react';
import { StacksMocknet, StacksMainnet, StacksTestnet } from '@stacks/network';
import { UserSession, AppConfig } from 'blockstack';

const appConfig = new AppConfig(['store_write', 'publish_data']);
const userSession = new UserSession({ appConfig });

const useStacks = () => {
  const [userData, setUserData] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [network, setNetwork] = useState(new StacksMainnet());

  useEffect(() => {
    if (userSession.isUserSignedIn()) {
      setIsConnected(true);
      setUserData(userSession.loadUserData());
    }
  }, []);

  const connectWallet = () => {
    userSession.redirectToSignIn();
  };

  const disconnectWallet = () => {
    userSession.signUserOut(window.location.origin);
    setIsConnected(false);
    setUserData(null);
  };

  const fetchUserBalance = async (address) => {
    const response = await fetch(`${network.getCoreApiUrl()}/v2/accounts/${address}`);
    const data = await response.json();
    return data.balance;
  };

  return {
    userData,
    isConnected,
    connectWallet,
    disconnectWallet,
    fetchUserBalance,
  };
};

export default useStacks;