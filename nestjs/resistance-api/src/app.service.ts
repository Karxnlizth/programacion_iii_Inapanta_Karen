import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello Karen Inapanta!';
  }
  getHealth(): any {
  return {
    service: 'resistance-api',
    autor: 'Karen Inapanta',
    version: '0.0.1'
   };
  }
}
