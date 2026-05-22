import { Seeder } from 'typeorm-extension';
import { DataSource } from 'typeorm';
import { Product } from 'src/product-catalog/domain/product/product.entity';
import { StorageFileHandler } from 'src/app/infrastructure/storage/file-storage.service';
import { ConfigService } from '@nestjs/config';
import { DriveConfigurationService } from 'src/app/infrastructure/storage/drive-config';

export default class ProductCatalogSeeder implements Seeder {
  private storageFileHandler: StorageFileHandler;
  private configService: ConfigService;
  private productsSeedFilePath: string;
  private fileName: string = 'catalog_products.json';
  constructor() {
    this.storageFileHandler = new StorageFileHandler(
      new ConfigService(),
      new DriveConfigurationService(),
    );
    this.configService = new ConfigService();
    this.productsSeedFilePath =
      this.configService.get<string>('SEED_FILES_PATH') + this.fileName;
  }
  async run(dataSource: DataSource): Promise<void> {
    const repository = dataSource.getRepository(Product);
    const products = await this.storageFileHandler.getFile(
      this.productsSeedFilePath,
    );
    await repository.insert(products);
  }
}
