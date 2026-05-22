import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { BillingAccount } from 'src/billing/domain/billing-account/billing-account.entity';
import { BillingAccountRepository } from 'src/billing/infrastructure/repositories/billing-account/billing-account.repository';

@Injectable()
export class GetBillingAccountsHandler {
  constructor(
    @InjectRepository(BillingAccountRepository)
    private readonly repository: BillingAccountRepository,
  ) {}

  async handle(query): Promise<BillingAccount[]> {
    const { page = 1, limit = 50 } = query;

    return await this.repository.getBillingAccounts(page, limit);
  }
}
