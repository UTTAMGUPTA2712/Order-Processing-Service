import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryColumn,
  UpdateDateColumn,
} from 'typeorm';
import { StatusEnum } from './enums/status.enum';
import { Exclude } from 'class-transformer';

@Entity('sales_order')
export class Order {
  markAsPlaced() {
    this.status = StatusEnum.PLACED;
  }

  markAsBilled() {
    this.status = StatusEnum.BILLED;
  }

  markAsPaymentFailed() {
    this.status = StatusEnum.PAYMENT_FAILED;
  }

  markAsReadyToShip() {
    this.status = StatusEnum.READY_TOSHIP;
  }

  markAsCanceled() {
    this.status = StatusEnum.CANCELED;
  }

  @PrimaryColumn('uuid')
  order_id: string;

  @Column({ type: 'json', nullable: false })
  products_id: [
    {
      id: string;
      quantity: number;
    },
  ];

  @Column({ type: 'uuid', nullable: false })
  customer_id: string;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
    default: 0,
  })
  total_amount: number;

  @Column({ type: 'enum', enum: StatusEnum, default: StatusEnum.PENDING })
  status: StatusEnum;

  @CreateDateColumn({ type: 'timestamp' })
  @Exclude()
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  @Exclude()
  updated_at: Date;
}
