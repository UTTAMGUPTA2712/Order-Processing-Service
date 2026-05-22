import { InjectRepository } from '@nestjs/typeorm';
import { BackOrdered } from 'src/shipping/domain/order/event/back-ordered';
import { ShippingLabelCreated } from 'src/shipping/domain/shipping-label/event/shipping-label-created';

import { OrderRepository } from 'src/shipping/infrastructure/repositories/order/order.repository';
import { OutboxMessageRepository } from 'src/shipping/infrastructure/repositories/outbox-message/outbox-message.repository';
import { ProductRepository } from 'src/shipping/infrastructure/repositories/product/product.repository';
import { DataSource } from 'typeorm';

export class CreateShippingLabelHandler {
  constructor(
    private datasources: DataSource,
    @InjectRepository(OrderRepository)
    private readonly orderRepository: OrderRepository,
    @InjectRepository(ProductRepository)
    private readonly productRepository: ProductRepository,
    @InjectRepository(OutboxMessageRepository)
    private readonly outboxMessageRepository: OutboxMessageRepository,
  ) {}

  async handle(uuid: string, transaction: any) {
    const shippingOrder = await this.orderRepository.findOneOrder(
      uuid,
      transaction,
    );
    if (shippingOrder.isValidated()) {
      const products = await this.productRepository.getProducts(
        1,
        shippingOrder.products_id.length,
        shippingOrder.products_id.map((product) => product.id),
        transaction,
      );

      try {
        let error = null;
        const updatedproducts = products.map(async (product) => {
          const shipOrder = shippingOrder.products_id.find(
            (order) => order.id === product.product_id,
          );

          if (+product.quantity_on_hand < +shipOrder.quantity) {
            error = 'Not enough stock';
          } else {
            product.deductStock(shipOrder.quantity);
          }
          return product;
        });
        if (error) {
          throw new Error(error);
        }
        await this.productRepository.updateProducts(
          updatedproducts,
          transaction,
        );

        return await this.outboxMessageRepository.storeOutboxMessage(
          new ShippingLabelCreated(shippingOrder),
          transaction,
        );
      } catch (error) {
        if (error.message === 'Not enough stock') {
          return this.outboxMessageRepository.storeOutboxMessage(
            new BackOrdered(shippingOrder),
            transaction,
          );
        }
        return;
      }
    }
  }
}
