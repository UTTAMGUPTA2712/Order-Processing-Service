import { InjectRepository } from '@nestjs/typeorm';

import { OrderRepository } from 'src/sales/infrastructure/repositories/order/order.repository';

export class MarkOrderAsBilledHandler {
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
