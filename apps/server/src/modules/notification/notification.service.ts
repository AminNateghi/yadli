import { MailerService } from '@nestjs-modules/mailer';
import { Injectable, Logger } from '@nestjs/common';
import { LANGUAGE } from '@yadli/domain';

export type EmailTemplate = 'activation-email' | 'welcome-email';

export interface INotificationEmail {
  to: string;
  subject: string;
  template: EmailTemplate;
  language: LANGUAGE;
  context: any;
}

@Injectable()
export class NotificationService {
  constructor(private readonly mailerService: MailerService) {}

  async sendEmail(payload: INotificationEmail) {
    try {
      const domain = 'yad.li';
      const template = `${payload.template}_${payload.language}`;

      await this.mailerService.sendMail({
        to: payload.to,
        from: `notifications@${domain}`,
        subject: payload.subject,
        template: template,
        context: {
          ...payload.context,
        },
      });
    } catch (error) {
      Logger.error('NotificationService.sendEmail', error);
    }
  }
}
