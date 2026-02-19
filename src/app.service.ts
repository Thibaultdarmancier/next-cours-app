import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello Netjs!!!';
  }

  getName(): string {
    return 'My name is Netjs';
  }

  getJson(){
    return {
      name: 'Netjs',
      lastname: 'Cours',
      age: 1,
    };
  }

    getJson2() {
    return {
      name: 'kittasil2',
      lastname: 'silanon2',
      age: 40,
    };
}}