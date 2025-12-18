import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BackgroundService } from './background.service';
import { BackgroundController } from './background.controller';
import { SysBackgroundEntity } from './entities/background.entity';
@Module({
  imports: [TypeOrmModule.forFeature([SysBackgroundEntity])],
  controllers: [BackgroundController],
  providers: [BackgroundService],
})
export class BackgroundModule {}
