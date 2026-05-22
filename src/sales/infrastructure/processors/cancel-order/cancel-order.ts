import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';

import { DataSource } from 'typeorm';
import { Message } from '../common/message.interface';
import { MessageBody } from './cancel-order.interface';
import { InboxMessageRepository } from '../../repositories/inbox-message/inbox-message.repository';
import { MarkOrderAsCancelledHandler } from 'src/sales/features/mark-order-as-cancelled/mark-order-as-cancelled';

export class CancelOrder {
  constructor(
    @InjectDataSource()
    private dataSource: DataSource,
    @InjectRepository(InboxMessageRepository)
    private inboxMessageRepository: InboxMessageRepository,
    private markOrderAsCancelledHandler: MarkOrderAsCancelledHandler,
  ) {}

  getHandlerName(): string {
    return this.constructor.name;
  }

  async handleEvent(payload: Message<MessageBody>) {
    await this.dataSource.transaction(async (transaction) => {
      const { order_id } = payload.body || {};

      await this.markOrderAsCancelledHandler.handle(order_id, transaction);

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
