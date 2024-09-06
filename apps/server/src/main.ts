import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const globalPrefix = 'api';
  app.setGlobalPrefix(globalPrefix);
  app.enableCors({ origin: true, preflightContinue: false, methods: 'GET,HEAD,PUT,PATCH,POST,DELETE' });
  const port = configService.get('nodeApiPort') || 3000;
  await app.listen(3000);
  Logger.log('port env: ' + configService.get('nodeApiPort'));
  Logger.log('port env: ' + configService.get('NODE_API_PORT'));
  Logger.log(`🚀 Server: http://localhost:${port}/${globalPrefix}`);
}
bootstrap();
