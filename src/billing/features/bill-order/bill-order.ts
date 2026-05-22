import { InjectRepository } from '@nestjs/typeorm';
import { randomUUID } from 'crypto';
import { TypeEnum } from 'src/billing/domain/order/enums/type.enum';
import { OrderBilled } from 'src/billing/domain/order/event/order-billed';
import { PaymentFailed } from 'src/billing/domain/order/event/payment-failed';
import { MessageBody } from 'src/billing/infrastructure/processors/bill-order/bill-order.interface';
import { BillingAccountRepository } from 'src/billing/infrastructure/repositories/billing-account/billing-account.repository';
import { OrderRepository } from 'src/billing/infrastructure/repositories/order/order.repository';
import { OutboxMessageRepository } from 'src/billing/infrastructure/repositories/outbox-message/outbox-message.repository';
import { TransactionRepository } from 'src/billing/infrastructure/repositories/transaction/transaction.repository';

export class BillOrderHandler {
  constructor(
    @InjectRepository(OrderRepository)
    private readonly orderRepository: OrderRepository,
    @InjectRepository(BillingAccountRepository)
    private readonly billingAccountRepository: BillingAccountRepository,
    @InjectRepository(OutboxMessageRepository)
    private readonly outboxMessageRepository: OutboxMessageRepository,
    @InjectRepository(TransactionRepository)
    private readonly transactionRepository: TransactionRepository,
  ) {}

  async handle(payload: MessageBody, transaction: any) {
    const order = await this.orderRepository.findOneOrder(
      payload.order_id,
      transaction,
    );

    const billingAccount =
      await this.billingAccountRepository.findOneBillingAccount(
        order.billing_account_id,
      );
    try {
      billingAccount.billOrder(payload.order_total);

      await this.billingAccountRepository.updateBillingAccount(
        billingAccount.billing_account_id,
        billingAccount,
        transaction,
      );

      await this.transactionRepository.addTransaction(
        {
          order_id: order.order_id,
          amount: payload.order_total,
          type: TypeEnum.DEBIT,
          order_timestamp: new Date(),
          transaction_id: randomUUID(),
        },
        transaction,
      );

      await this.outboxMessageRepository.storeOutboxMessage(
        new OrderBilled(order),
        transaction,
      );
      return order;
    } catch (error) {
      if (error.message === 'Insufficient funds') {
        this.outboxMessageRepository.storeOutboxMessage(
          new PaymentFailed(order),
          transaction,
        );
      } else {
        console.log(error);
        throw error;
      }
    }
  }
}
