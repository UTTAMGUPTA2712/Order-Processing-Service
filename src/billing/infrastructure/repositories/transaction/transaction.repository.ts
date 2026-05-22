import { Injectable } from '@nestjs/common';
import { TypeEnum } from 'src/billing/domain/order/enums/type.enum';
import { Transaction } from 'src/billing/domain/transaction/transaction.entity';
import { DataSource, EntityManager, Repository } from 'typeorm';

@Injectable()
export class TransactionRepository extends Repository<Transaction> {
  constructor(dataSource: DataSource) {
    super(Transaction, dataSource.createEntityManager());
  }

  async findOneTransaction(order_id: string) {
    return this.findOne({ where: { order_id, type: TypeEnum.DEBIT } });
  }

  async addTransaction(payload: Transaction, transaction?: EntityManager) {
    if (transaction) {
      return transaction.save(Transaction, payload);
    }
    return this.save(payload);
  }
}
