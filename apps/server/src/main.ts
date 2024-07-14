import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const globalPrefix = 'api';
  app.setGlobalPrefix(globalPrefix);
  app.enableCors({ origin: true, preflightContinue: false, methods: 'GET,HEAD,PUT,PATCH,POST,DELETE' });
  const port = process.env.NODE_API_PORT || 3000;
  await app.listen(3000);
  Logger.log(`🚀 Server: http://localhost:${port}/${globalPrefix}`);
}
bootstrap();
