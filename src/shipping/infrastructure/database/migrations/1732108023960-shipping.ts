import { MigrationInterface, QueryRunner } from 'typeorm';

export class Shipping1732108023960 implements MigrationInterface {
  name = 'Shipping1732108023960';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "shipping_label" ("order_id" uuid NOT NULL, CONSTRAINT "PK_5f498955f4dd9e9d5f5cd371652" PRIMARY KEY ("order_id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "shipping_product" ("product_id" uuid NOT NULL, "quantity_on_hand" integer, CONSTRAINT "PK_2aaf77914638849fc5870b6b39e" PRIMARY KEY ("product_id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."shipping_outbox_message_status_enum" AS ENUM('sent', 'pending')`,
    );
    await queryRunner.query(
      `CREATE TABLE "shipping_outbox_message" ("id" SERIAL NOT NULL, "message_id" uuid NOT NULL, "type" character varying(255) NOT NULL, "headers" json NOT NULL, "properties" json NOT NULL, "body" json NOT NULL, "status" "public"."shipping_outbox_message_status_enum" NOT NULL DEFAULT 'pending', "sent_at" TIMESTAMP, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_a452c0364d78c99d47adb577824" UNIQUE ("message_id"), CONSTRAINT "PK_b0f1efed9d6307b39e2089de2df" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "shipping_order" ("order_id" uuid NOT NULL, "products_id" json, "shipping_address" character varying NOT NULL, "is_placed" boolean NOT NULL DEFAULT false, "is_billed" boolean NOT NULL DEFAULT false, CONSTRAINT "PK_6f358d2665946e173642380dfc5" PRIMARY KEY ("order_id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "shipping_inbox_message" ("id" SERIAL NOT NULL, "message_id" uuid NOT NULL, "handler_name" character varying NOT NULL, "handled_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "shipping_unique_message_handler" UNIQUE ("message_id", "handler_name"), CONSTRAINT "PK_8b26140d4c94d594ac07a996d18" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "shipping_inbox_message"`);
    await queryRunner.query(`DROP TABLE "shipping_order"`);
    await queryRunner.query(`DROP TABLE "shipping_outbox_message"`);
    await queryRunner.query(
      `DROP TYPE "public"."shipping_outbox_message_status_enum"`,
    );
    await queryRunner.query(`DROP TABLE "shipping_product"`);
    await queryRunner.query(`DROP TABLE "shipping_label"`);
  }
}
