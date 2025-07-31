import { join } from 'path';
import { Module } from '@nestjs/common';
import { MailerModule } from '@nestjs-modules/mailer';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { HandlebarsAdapter } from '@nestjs-modules/mailer/dist/adapters/handlebars.adapter';
import { Environment } from '../../environments/environment.interface';

@Module({
  imports: [
    MailerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService<Environment>) => ({
        transport: {
          host: configService.get('mailerHost'),
          port: configService.get('mailerPort'),
          secure: configService.get('mailerIsSecure'),
          auth: {
            user: configService.get('mailerAuthUser'),
            pass: configService.get('mailerAuthPassword'),
          },
        },
        template: {
          dir: join(__dirname, '..', '/client/browser/assets/templates'), // Path email templates
          adapter: new HandlebarsAdapter(),
          options: {
            strict: true,
          },
        },
      }),
    }),
  ],
  exports: [MailerModule],
})
export class MailerCustomModule {}
