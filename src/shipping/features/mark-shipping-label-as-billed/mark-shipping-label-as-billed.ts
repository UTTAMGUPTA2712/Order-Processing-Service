import { InjectRepository } from '@nestjs/typeorm';

import { OrderRepository } from 'src/shipping/infrastructure/repositories/order/order.repository';

export class MarkShippingLabelAsBilledHandler {
  constructor(
    @InjectRepository(OrderRepository)
    private readonly repository: OrderRepository,
  ) {}

  async handle(uuid: string, transaction: any) {
    const shippingOrder = await this.repository.findOneOrder(uuid);

    shippingOrder.markAsBilled();

    return await this.repository.updateOrder(uuid, shippingOrder, transaction);
  }
}
