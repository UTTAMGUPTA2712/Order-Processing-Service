import { MigrationInterface, QueryRunner } from 'typeorm';

export class Billing1732107942346 implements MigrationInterface {
  name = 'Billing1732107942346';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "public"."billing-transaction_type_enum" AS ENUM('credit', 'debit', 'refund', 'failed')`,
    );
    await queryRunner.query(
      `CREATE TABLE "billing-transaction" ("transaction_id" uuid NOT NULL DEFAULT uuid_generate_v4(), "order_id" uuid NOT NULL, "amount" numeric(10,2) NOT NULL, "order_timestamp" TIMESTAMP, "type" "public"."billing-transaction_type_enum" NOT NULL DEFAULT 'debit', CONSTRAINT "PK_1df32196e438ef90acf0963fdbf" PRIMARY KEY ("transaction_id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."billing_outbox_message_status_enum" AS ENUM('sent', 'pending')`,
    );
    await queryRunner.query(
      `CREATE TABLE "billing_outbox_message" ("id" SERIAL NOT NULL, "message_id" uuid NOT NULL, "type" character varying(255) NOT NULL, "headers" json NOT NULL, "properties" json NOT NULL, "body" json NOT NULL, "status" "public"."billing_outbox_message_status_enum" NOT NULL DEFAULT 'pending', "sent_at" TIMESTAMP, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_667b0429cab927d6b8f4939d26d" UNIQUE ("message_id"), CONSTRAINT "PK_c9eb3c4f08cea48f0894c2ce71b" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "billing_inbox_message" ("id" SERIAL NOT NULL, "message_id" uuid NOT NULL, "handler_name" character varying NOT NULL, "handled_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "billing_unique_message_handler" UNIQUE ("message_id", "handler_name"), CONSTRAINT "PK_742f0a856dfd073b9893eabf173" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "billing_account" ("billing_account_id" uuid NOT NULL, "balance" numeric(10,2) NOT NULL, "card_number" character varying NOT NULL, CONSTRAINT "PK_e0d75a3ded647bc5c3843d65515" PRIMARY KEY ("billing_account_id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "billing_order" ("order_id" uuid NOT NULL, "billing_account_id" character varying NOT NULL, "billing_address" character varying NOT NULL, CONSTRAINT "PK_0d2f61f55312286f2524fd9f56d" PRIMARY KEY ("order_id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "billing_order"`);
    await queryRunner.query(`DROP TABLE "billing_account"`);
    await queryRunner.query(`DROP TABLE "billing_inbox_message"`);
    await queryRunner.query(`DROP TABLE "billing_outbox_message"`);
    await queryRunner.query(
      `DROP TYPE "public"."billing_outbox_message_status_enum"`,
    );
    await queryRunner.query(`DROP TABLE "billing-transaction"`);
    await queryRunner.query(
      `DROP TYPE "public"."billing-transaction_type_enum"`,
    );
  }
}
