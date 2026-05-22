import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { Message } from '../common/message.interface';
import { MessageBody } from './mark-order-as-billed.interface';
import { InboxMessageRepository } from '../../repositories/inbox-message/inbox-message.repository';
import { MarkOrderAsBilledHandler } from 'src/sales/features/mark-order-as-billed/mark-order-as-billed';

export class MarkOrderAsBilled {
  constructor(
    @InjectDataSource()
    private dataSource: DataSource,
    @InjectRepository(InboxMessageRepository)
    private inboxMessageRepository: InboxMessageRepository,
    private markOrderAsBilledHandler: MarkOrderAsBilledHandler,
  ) {}

  getHandlerName(): string {
    return this.constructor.name;
  }

  async handleEvent(payload: Message<MessageBody>) {
    await this.dataSource.transaction(async (transaction) => {
      const { order_id } = payload.body || {};

      await this.markOrderAsBilledHandler.handle(order_id, transaction);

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
