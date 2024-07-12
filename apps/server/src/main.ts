import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  // const app = await NestFactory.create(AppModule);
  // const app: NestExpressApplication = await NestFactory.create(AppModule, {
  //   cors: {
  //     origin: true,
  //     preflightContinue: false,
  //     methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  //   },
  // });

  // await app.listen(3000);

  const app = await NestFactory.create(AppModule);
  const globalPrefix = 'api';
  app.setGlobalPrefix(globalPrefix);
  const port = process.env.PORT || 3000;
  await app.listen(port);
  Logger.log(
    `🚀 Server: http://localhost:${port}/${globalPrefix}`
  );
}
bootstrap();
