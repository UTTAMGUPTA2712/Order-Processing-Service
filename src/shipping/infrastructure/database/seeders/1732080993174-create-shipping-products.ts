import { Seeder } from 'typeorm-extension';
import { DataSource } from 'typeorm';
import { Product } from 'src/shipping/domain/product/product.entity';
import { StorageFileHandler } from 'src/app/infrastructure/storage/file-storage.service';
import { ConfigService } from '@nestjs/config';
import { DriveConfigurationService } from 'src/app/infrastructure/storage/drive-config';

export default class ShippingProductSeeder implements Seeder {
  private storageFileHandler: StorageFileHandler;
  private configService: ConfigService;
  private productsSeedFilePath: string;
  private fileName: string = 'shipping_products.json';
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
