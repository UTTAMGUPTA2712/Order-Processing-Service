import { Entity, PrimaryColumn } from 'typeorm';

@Entity('shipping_label')
export class ShippingLabel {
  @PrimaryColumn('uuid')
  order_id: string;
}
