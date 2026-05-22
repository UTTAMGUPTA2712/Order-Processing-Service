import { Injectable } from '@nestjs/common';

@Injectable()
export class AppHandler {
  public handle(): string {
    return 'This is the Order Processing Service';
  }
}
