import { Transaction } from './transaction';

export interface Account {
  id: number;
  balance: number;
  transactions: Transaction[];
}
