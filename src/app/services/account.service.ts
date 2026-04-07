import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Account } from '../models/account';
import { Transaction } from '../models/transaction';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private initialAccount: Account = {
    id: 1,
    balance: 5000,
    transactions: [],
  };
  private accountSubject = new BehaviorSubject<Account>(this.initialAccount);
  account$ = this.accountSubject.asObservable();
  get account(): Account {
    return this.accountSubject.value;
  }
  deposit(amount: number) {
    const account = this.account;
    const transaction: Transaction = {
      id: Date.now(),
      type: 'deposit',
      amount,
      date: new Date(),
    };
    account.balance += amount;
    account.transactions.push(transaction);
    this.updateAccount(account);
  }
  withdraw(amount: number) {
    const account = this.account;
    if (account.balance < amount) {
      throw new Error('Brak środków na koncie');
    }
    const transaction: Transaction = {
      id: Date.now(),
      type: 'withdrawal',
      amount,
      date: new Date(),
    };
    account.balance -= amount;
    account.transactions.push(transaction);
    this.updateAccount(account);
  }
  private updateAccount(account: Account) {
    this.accountSubject.next(account);
    this.saveToStorage(account);
  
  }
  private saveToStorage(account: Account) {
    localStorage.setItem('account', JSON.stringify(account));
  }
  private loadFromStorage(): Account {
    const data = localStorage.getItem('account');
    return data ? JSON.parse(data) : this.initialAccount;
  }
}


  
