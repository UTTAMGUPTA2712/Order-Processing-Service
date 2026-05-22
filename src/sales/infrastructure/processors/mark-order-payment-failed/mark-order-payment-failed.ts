import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';

import { DataSource } from 'typeorm';
import { Message } from '../common/message.interface';
import { MessageBody } from './mark-order-payment-failed.interface';
import { InboxMessageRepository } from '../../repositories/inbox-message/inbox-message.repository';
import { MarkOrderAsPaymentFailedHandler } from 'src/sales/features/mark-order-as-payment-failed/mark-order-as-payment-failed';

export class MarkOrderPaymentFailed {
  constructor(
    @InjectDataSource()
    private dataSource: DataSource,
    @InjectRepository(InboxMessageRepository)
    private inboxMessageRepository: InboxMessageRepository,
    private markOrderPaymentFailedHandler: MarkOrderAsPaymentFailedHandler,
  ) {}

  getHandlerName(): string {
    return this.constructor.name;
  }

  async handleEvent(payload: Message<MessageBody>) {
    await this.dataSource.transaction(async (transaction) => {
      const { order_id } = payload.body || {};

      await this.markOrderPaymentFailedHandler.handle(order_id, transaction);

      await this.inboxMessageRepository.storeInboxMessage(
        {
          message_id: payload.messageId,
          handler_name: this.getHandlerName(),
        },
        transaction,
      );
    });
  }
}
