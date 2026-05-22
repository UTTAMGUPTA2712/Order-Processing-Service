import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';

import { DataSource } from 'typeorm';
import { Message } from '../common/message.interface';
import { MessageBody } from './mark-shipping-label-as-billed.interface';
import { InboxMessageRepository } from '../../repositories/inbox-message/inbox-message.repository';
import { MarkShippingLabelAsBilledHandler } from 'src/shipping/features/mark-shipping-label-as-billed/mark-shipping-label-as-billed';
import { CreateShippingLabelHandler } from 'src/shipping/features/create-shipping-label/create-shipping-label';

export class MarkShippingLabelAsBilled {
  constructor(
    @InjectDataSource()
    private dataSource: DataSource,
    @InjectRepository(InboxMessageRepository)
    private inboxMessageRepository: InboxMessageRepository,
    private createShippingLabelHandler: CreateShippingLabelHandler,
    private markShippingLabelAsBilledHandler: MarkShippingLabelAsBilledHandler,
  ) {}

  getHandlerName(): string {
    return this.constructor.name;
  }

  async handleEvent(payload: Message<MessageBody>) {
    const { order_id } = payload.body || {};

    await this.dataSource.transaction(async (transaction) => {
      await this.markShippingLabelAsBilledHandler.handle(order_id, transaction);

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
