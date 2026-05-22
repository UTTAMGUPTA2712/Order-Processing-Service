import { InjectRepository } from '@nestjs/typeorm';
import { OrderPlaced } from 'src/sales/domain/order/event/order-placed';
import { OrderRepository } from 'src/sales/infrastructure/repositories/order/order.repository';
import { OutboxMessageRepository } from 'src/sales/infrastructure/repositories/outbox-message/outbox-message.repository';
import { DataSource } from 'typeorm';

export class PlaceSalesOrderHandler {
  constructor(
    private dataSource: DataSource,

    @InjectRepository(OrderRepository)
    private readonly orderRepository: OrderRepository,
    @InjectRepository(OutboxMessageRepository)
    private readonly outboxMessageRepository: OutboxMessageRepository,
  ) {}

  async handle(uuid: string) {
    const order = await this.orderRepository.findOneOrder(uuid);

    order.markAsPlaced();
    return await this.dataSource.transaction(async (transaction) => {
      await this.orderRepository.updateOrder(uuid, order, transaction);

      await this.outboxMessageRepository.storeOutboxMessage(
        new OrderPlaced(order),
        transaction,
      );
    });
  }
}
