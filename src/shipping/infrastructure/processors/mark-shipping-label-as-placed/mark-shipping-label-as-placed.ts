import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';

import { DataSource } from 'typeorm';
import { Message } from '../common/message.interface';
import { MessageBody } from './mark-shipping-label-as-placed.interface';
import { InboxMessageRepository } from '../../repositories/inbox-message/inbox-message.repository';
import { CreateShippingLabelHandler } from 'src/shipping/features/create-shipping-label/create-shipping-label';
import { MarkShippingLabelAsPlacedHandler } from 'src/shipping/features/mark-shipping-label-as-placed/mark-shipping-label-as-placed';

export class MarkShippingLabelAsPlaced {
  constructor(
    @InjectDataSource()
    private dataSource: DataSource,
    @InjectRepository(InboxMessageRepository)
    private inboxMessageRepository: InboxMessageRepository,
    private createShippingLabelHandler: CreateShippingLabelHandler,
    private markShippingLabelAsPlacedHandler: MarkShippingLabelAsPlacedHandler,
  ) {}

  getHandlerName(): string {
    return this.constructor.name;
  }

  async handleEvent(payload: Message<MessageBody>) {
    const { order_id } = payload.body || {};
    await this.dataSource.transaction(async (transaction) => {
      await this.markShippingLabelAsPlacedHandler.handle(
        payload.body,
        transaction,
      );

      await this.createShippingLabelHandler.handle(order_id, transaction);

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
