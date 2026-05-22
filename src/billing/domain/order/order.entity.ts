import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('billing_order')
export class Order {
  @PrimaryColumn('uuid')
  order_id: string;

  @Column()
  billing_account_id: string;

  @Column({ type: 'varchar', nullable: false })
  billing_address: string;
}
