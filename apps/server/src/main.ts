import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // const app: NestExpressApplication = await NestFactory.create(AppModule, {
  //   cors: {
  //     origin: true,
  //     preflightContinue: false,
  //     methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  //   },
  // });

  await app.listen(3000);
}
bootstrap();
