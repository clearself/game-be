import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NoticeService } from './notice.service';
import { NoticeController } from './notice.controller';
import { SysNoticeEntity } from './entities/notice.entity';
import { MailService } from 'src/module/mail/mail.service';
@Module({
  imports: [TypeOrmModule.forFeature([SysNoticeEntity])],
  controllers: [NoticeController],
  providers: [NoticeService, MailService],
})
export class NoticeModule {}
