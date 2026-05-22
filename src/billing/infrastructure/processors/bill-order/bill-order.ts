import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';

import { DataSource } from 'typeorm';
import { Message } from '../common/message.interface';
import { MessageBody } from './bill-order.interface';
import { InboxMessageRepository } from '../../repositories/inbox-message/inbox-message.repository';
import { BillOrderHandler } from 'src/billing/features/bill-order/bill-order';

export class BillOrder {
  constructor(
    @InjectDataSource()
    private dataSource: DataSource,
    @InjectRepository(InboxMessageRepository)
    private inboxMessageRepository: InboxMessageRepository,
    private billOrderHandler: BillOrderHandler,
  ) {}

  getHandlerName(): string {
    return this.constructor.name;
  }

  async handleEvent(payload: Message<MessageBody>) {
    await this.dataSource.transaction(async (transaction) => {
      await this.billOrderHandler.handle(payload.body, transaction);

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
