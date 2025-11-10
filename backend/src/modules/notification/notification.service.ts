import { MailerService } from '@nestjs-modules/mailer';
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { LANGUAGE } from '@shared/dist';
import { Environment } from '../../environments/environment.interface';

// export type EmailTemplate = 'activation-email' | 'welcome-email' | 'login-code-email';

// export interface INotificationEmail {
//   to: string;
//   from?: string;
//   subject: string;
//   template: EmailTemplate;
//   language: LANGUAGE;
//   context: any;
// }

@Injectable()
export class NotificationService {
  constructor(private readonly mailerService: MailerService, private configService: ConfigService<Environment>) {}

  // async sendEmail(payload: INotificationEmail) {
  //   try {
  //     const template = `${payload.template}_${payload.language}`;
  //     const from = payload.from ?? this.configService.get('mailerAuthUser');

  //     await this.mailerService.sendMail({
  //       to: payload.to,
  //       from: `Yad.li <${from}>`,
  //       subject: payload.subject,
  //       template: template,
  //       context: {
  //         ...payload.context,
  //       },
  //     });
  //   } catch (error) {
  //     Logger.error('NotificationService.sendEmail', error);
  //   }
  // }

  async sendEmailToken(to: string, code: number, defaultLanguage: LANGUAGE): Promise<boolean> {
    try {
      const from = this.configService.get('mailerAuthUser');

      await this.mailerService.sendMail({
        to: to,
        from: `Yad.li <${from}>`,
        subject: defaultLanguage == 'en' ? 'Token Code' : 'کد ورود',
        template: `login-by-code_${defaultLanguage}`,
        context: {
          code: code,
        },
      });
      return true;
    } catch (error) {
      Logger.error('NotificationService.sendEmailToken', error);
      return false;
    }
  }
}
