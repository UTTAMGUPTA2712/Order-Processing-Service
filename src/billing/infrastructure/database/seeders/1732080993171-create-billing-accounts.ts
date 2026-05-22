import { Seeder } from 'typeorm-extension';
import { DataSource } from 'typeorm';
import { StorageFileHandler } from 'src/app/infrastructure/storage/file-storage.service';
import { ConfigService } from '@nestjs/config';
import { DriveConfigurationService } from 'src/app/infrastructure/storage/drive-config';
import { BillingAccount } from 'src/billing/domain/billing-account/billing-account.entity';

export default class BillingAccountsSeeder implements Seeder {
  private storageFileHandler: StorageFileHandler;
  private configService: ConfigService;
  private billingAccountssSeedFilePath: string;
  private fileName: string = 'billing_accounts.json';
  constructor() {
    this.storageFileHandler = new StorageFileHandler(
      new ConfigService(),
      new DriveConfigurationService(),
    );
    this.configService = new ConfigService();
    this.billingAccountssSeedFilePath =
      this.configService.get<string>('SEED_FILES_PATH') + this.fileName;
  }
  async run(dataSource: DataSource): Promise<void> {
    const repository = dataSource.getRepository(BillingAccount);
    const billingAccountss = await this.storageFileHandler.getFile(
      this.billingAccountssSeedFilePath,
    );
    await repository.insert(billingAccountss);
  }
}
