export interface User {
    address: string;
    balance: number;
    transactions: Transaction[];
}

export interface Transaction {
    id: string;
    amount: number;
    timestamp: Date;
    status: 'pending' | 'completed' | 'failed';
}