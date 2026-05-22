import { MigrationInterface, QueryRunner } from 'typeorm';

export class Sales1732107961773 implements MigrationInterface {
  name = 'Sales1732107961773';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "public"."sales_outbox_message_status_enum" AS ENUM('sent', 'pending')`,
    );
    await queryRunner.query(
      `CREATE TABLE "sales_outbox_message" ("id" SERIAL NOT NULL, "message_id" uuid NOT NULL, "type" character varying(255) NOT NULL, "headers" json NOT NULL, "properties" json NOT NULL, "body" json NOT NULL, "status" "public"."sales_outbox_message_status_enum" NOT NULL DEFAULT 'pending', "sent_at" TIMESTAMP, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_0d5c65f7610f7c9e0fe5d345961" UNIQUE ("message_id"), CONSTRAINT "PK_c687f890214285cbee6c9816f6e" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "sales_product" ("product_id" uuid NOT NULL, "price" numeric(10,2) NOT NULL, CONSTRAINT "PK_e4a6a8d75f87381b593f7dff5b2" PRIMARY KEY ("product_id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."sales_order_status_enum" AS ENUM('pending', 'placed', 'billed', 'payment_failed', 'ready_to_ship', 'canceled')`,
    );
    await queryRunner.query(
      `CREATE TABLE "sales_order" ("order_id" uuid NOT NULL, "products_id" json NOT NULL, "customer_id" uuid NOT NULL, "total_amount" numeric(10,2) NOT NULL DEFAULT '0', "status" "public"."sales_order_status_enum" NOT NULL DEFAULT 'pending', "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_68d7141f075fdbebf7db5bd4415" PRIMARY KEY ("order_id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "sales_inbox_message" ("id" SERIAL NOT NULL, "message_id" uuid NOT NULL, "handler_name" character varying NOT NULL, "handled_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "sales_unique_message_handler" UNIQUE ("message_id", "handler_name"), CONSTRAINT "PK_ccb0abcd8cf6cce11dd529333ce" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "sales_inbox_message"`);
    await queryRunner.query(`DROP TABLE "sales_order"`);
    await queryRunner.query(`DROP TYPE "public"."sales_order_status_enum"`);
    await queryRunner.query(`DROP TABLE "sales_product"`);
    await queryRunner.query(`DROP TABLE "sales_outbox_message"`);
    await queryRunner.query(
      `DROP TYPE "public"."sales_outbox_message_status_enum"`,
    );
  }
}
