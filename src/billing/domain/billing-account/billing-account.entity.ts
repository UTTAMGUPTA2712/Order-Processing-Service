import { Column, Entity, PrimaryColumn } from 'typeorm';
import { Transaction } from '../transaction/transaction.entity';

@Entity('billing_account')
export class BillingAccount {
  billOrder(amount: number) {
    if (+this.balance < +amount) {
      throw new Error('Insufficient funds');
    }
    this.balance = +this.balance - +amount;
  }

  refundOrder(transaction: Transaction) {
    this.balance = +this.balance + +transaction.amount;
  }

  @PrimaryColumn('uuid')
  billing_account_id: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  balance: number;

  @Column({ type: 'varchar', nullable: false })
  card_number: string;
}
