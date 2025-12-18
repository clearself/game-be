import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

// 自定义邮件服务
@Injectable()
export class MailService {
  private transporter: any;
  private mailConfig: any;
  constructor(private readonly configService: ConfigService) {
    this.mailConfig = configService.get<any>('mail');
    // 创建一个Nodemailer transporter实例
    this.transporter = nodemailer.createTransport(this.mailConfig);
  }

  async sendVerificationCode(email: string, title: string, message: string) {
    const mailOptions: any = {
      // 发件邮箱
      from: this.mailConfig.auth.user,
      // 收件邮箱
      to: email,
      // 邮件主题
      subject: title,
      // 邮件正文
      html: `${message}`,
    };

    // 发送邮件
    await this.transporter.sendMail(mailOptions);
  }
}
