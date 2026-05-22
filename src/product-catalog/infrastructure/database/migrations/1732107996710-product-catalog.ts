import { MigrationInterface, QueryRunner } from 'typeorm';

export class ProductCatalog1732107996710 implements MigrationInterface {
  name = 'ProductCatalog1732107996710';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "product_catalog_product" ("product_id" uuid NOT NULL, "name" character varying NOT NULL, "description" character varying NOT NULL, "product_url" text, CONSTRAINT "PK_6465edb6da4a47738faeb9ee796" PRIMARY KEY ("product_id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "product_catalog_product"`);
  }
}
