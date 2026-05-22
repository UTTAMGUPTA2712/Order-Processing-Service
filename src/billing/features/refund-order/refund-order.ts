import { InjectRepository } from '@nestjs/typeorm';
import { OrderRefunded } from 'src/billing/domain/order/event/order-refunded';
import { BillingAccountRepository } from 'src/billing/infrastructure/repositories/billing-account/billing-account.repository';
import { OrderRepository } from 'src/billing/infrastructure/repositories/order/order.repository';
import { OutboxMessageRepository } from 'src/billing/infrastructure/repositories/outbox-message/outbox-message.repository';
import { TransactionRepository } from 'src/billing/infrastructure/repositories/transaction/transaction.repository';

export class RefundOrderHandler {
  constructor(
    @InjectRepository(OrderRepository)
    private readonly orderRepository: OrderRepository,
    @InjectRepository(BillingAccountRepository)
    private readonly billingAccountRepository: BillingAccountRepository,
    @InjectRepository(OutboxMessageRepository)
    private readonly outboxMessageRepository: OutboxMessageRepository,
    private readonly transactionRepository: TransactionRepository,
  ) {}

  async handle(uuid: string, transaction: any) {
    const order = await this.orderRepository.findOneOrder(uuid);

    const transactionData =
      await this.transactionRepository.findOneTransaction(uuid);

    const billingAccount =
      await this.billingAccountRepository.findOneBillingAccount(
        order.billing_account_id,
      );

    billingAccount.refundOrder(transactionData);

    await this.billingAccountRepository.updateBillingAccount(
      billingAccount.billing_account_id,
      billingAccount,
      transaction,
    );

    await this.outboxMessageRepository.storeOutboxMessage(
      new OrderRefunded(order),
      transaction,
    );
  }
}
