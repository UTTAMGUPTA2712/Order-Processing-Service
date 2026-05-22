import { InjectRepository } from '@nestjs/typeorm';

import { OrderRepository } from 'src/sales/infrastructure/repositories/order/order.repository';

export class MarkOrderAsPaymentFailedHandler {
  constructor(
    @InjectRepository(OrderRepository)
    private readonly repository: OrderRepository,
  ) {}

  async handle(uuid: string, transaction: any) {
    const shippingOrder = await this.repository.findOneOrder(uuid);

    shippingOrder.markAsPaymentFailed();

    return await this.repository.updateOrder(uuid, shippingOrder, transaction);
  }
}
