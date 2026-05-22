import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';

import { DataSource } from 'typeorm';
import { Message } from '../common/message.interface';
import { MessageBody } from './refund-order.interface';
import { InboxMessageRepository } from '../../repositories/inbox-message/inbox-message.repository';
import { RefundOrderHandler } from 'src/billing/features/refund-order/refund-order';

export class RefundOrder {
  constructor(
    @InjectDataSource()
    private dataSource: DataSource,
    @InjectRepository(InboxMessageRepository)
    private inboxMessageRepository: InboxMessageRepository,
    private readonly refundOrderHandler: RefundOrderHandler,
  ) {}

  getHandlerName(): string {
    return this.constructor.name;
  }

  async handleEvent(payload: Message<MessageBody>) {
    const { order_id } = payload.body || {};
    await this.dataSource.transaction(async (transaction) => {
      await this.refundOrderHandler.handle(order_id, transaction);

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
