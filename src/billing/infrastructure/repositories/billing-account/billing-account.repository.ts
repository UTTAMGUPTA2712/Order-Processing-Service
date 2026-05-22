import { Injectable } from '@nestjs/common';
import { BillingAccount } from 'src/billing/domain/billing-account/billing-account.entity';
import { DataSource, EntityManager, Repository } from 'typeorm';

@Injectable()
export class BillingAccountRepository extends Repository<BillingAccount> {
  constructor(dataSource: DataSource) {
    super(BillingAccount, dataSource.createEntityManager());
  }

  async getBillingAccounts(
    page: number,
    limit: number,
  ): Promise<BillingAccount[]> {
    const skip = (page - 1) * limit;

    return this.find({ skip, take: limit });
  }

  async findOneBillingAccount(billing_account_id: string) {
    return this.findOne({ where: { billing_account_id } });
  }

  async updateBillingAccount(
    billing_account_id: string,
    billingAccount: BillingAccount,
    transaction: EntityManager,
  ) {
    if (transaction) {
      return transaction.update(
        BillingAccount,
        { billing_account_id },
        billingAccount,
      );
    }
    return this.update({ billing_account_id }, billingAccount);
  }
}
