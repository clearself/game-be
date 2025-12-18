import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { BaseEntity } from 'src/common/entities/base';

@Entity('sys_background', {
  comment: '背景信息表',
})
export class SysBackgroundEntity extends BaseEntity {
  @ApiProperty({ type: String, description: '背景ID' })
  @PrimaryGeneratedColumn({ type: 'int', name: 'background_id', comment: '背景ID' })
  public backgroundId: number;

  @Column({ type: 'varchar', name: 'name', length: 200, comment: '背景名称' })
  public name: string;

  @Column({ type: 'varchar', name: 'code', length: 64, comment: '背景值' })
  public code: string;

  @Column({ type: 'char', name: 'type', default: '0', comment: '背景类型' })
  public type: string;
}
