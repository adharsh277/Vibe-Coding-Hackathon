import { StacksClient } from '@stacks/blockchain-api-client';

const stacksClient = new StacksClient({
  url: 'https://stacks-node-api.mainnet.stacks.co',
});

export const fetchUserBalance = async (address: string) => {
  const response = await stacksClient.getBalance(address);
  return response.balance;
};

export const fetchTransactionHistory = async (address: string) => {
  const response = await stacksClient.getTransactionsByAddress(address);
  return response.results;
};

export default stacksClient;