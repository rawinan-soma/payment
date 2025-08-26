import { Controller } from '@nestjs/common';
import { AppService } from './app.service';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @MessagePattern({ cmd: 'get/payment' })
  getHello(): string {
    return this.appService.getHello();
  }

  @MessagePattern({ cmd: 'post/payment' })
  returnStringHandler(data: { s: string }) {
    return this.appService.returnString(data.s);
  }
}
