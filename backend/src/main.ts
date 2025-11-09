import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { Environment } from './environments/environment.interface';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService<Environment>);
  const globalPrefix = 'api';
  app.setGlobalPrefix(globalPrefix);
  app.enableCors({
    origin: true,
    // preflightContinue: false,
    // methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  });
  const port = configService.get('nodeApiPort') || 3000;
  await app.listen(port);
  Logger.log(`🚀 Server: http://localhost:${port}/${globalPrefix}`);
}
bootstrap();
