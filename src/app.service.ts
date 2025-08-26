import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!: Payment';
  }

  returnString(s: string) {
    console.log(s);
    return `Hello ${s} : Payment`;
  }
}
