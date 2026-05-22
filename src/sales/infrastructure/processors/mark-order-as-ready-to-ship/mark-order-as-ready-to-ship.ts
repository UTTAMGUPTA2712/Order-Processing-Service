import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';

import { DataSource } from 'typeorm';
import { Message } from '../common/message.interface';
import { MessageBody } from './mark-order-as-ready-to-ship.interface';
import { InboxMessageRepository } from '../../repositories/inbox-message/inbox-message.repository';
import { MarkOrderAsReadyToShipHandler } from 'src/sales/features/mark-order-as-ready-to-ship/mark-order-as-ready-to-ship';

export class MarkOrderAsReadyToShip {
  constructor(
    @InjectDataSource()
    private dataSource: DataSource,
    @InjectRepository(InboxMessageRepository)
    private inboxMessageRepository: InboxMessageRepository,
    private markOrderAsReadyToShipHandler: MarkOrderAsReadyToShipHandler,
  ) {}

  getHandlerName(): string {
    return this.constructor.name;
  }

  async handleEvent(payload: Message<MessageBody>) {
    await this.dataSource.transaction(async (transaction) => {
      const { order_id } = payload.body || {};

      await this.markOrderAsReadyToShipHandler.handle(order_id, transaction);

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
