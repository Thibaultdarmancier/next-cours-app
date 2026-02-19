import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('/showname')
  getName(): string {
    return this.appService.getName();
  }

  @Get('/showJson')
  getJson() {
    return this.appService.getJson();
  }

  @Get('/showjson') // localhost:3000/showjson
  getJson2() {
    return this.appService.getJson2();
  }
}
