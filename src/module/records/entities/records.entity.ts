import { Entity, Column, PrimaryColumn } from 'typeorm';
import { BaseEntity } from 'src/common/entities/base';
import { ApiProperty } from '@nestjs/swagger';

@Entity('super_records', {
  comment: 'Vue Super UI记录表',
})
export class SysRecordsEntity extends BaseEntity {
  @ApiProperty({ description: '访问记录ID' })
  @PrimaryColumn({ type: 'varchar', name: 'record_id', length: 100, comment: '访问记录ID' })
  public recordId: string;

  @ApiProperty({ description: '访问页面路径' })
  @Column({
    type: 'varchar',
    comment: '访问页面路径',
    length: 200,
    name: 'path',
  })
  public path: string;

  @ApiProperty({ description: '访问页面地址' })
  @Column({
    type: 'varchar',
    comment: '访问页面地址',
    length: 200,
    name: 'url',
  })
  public url: string;

  @ApiProperty({ description: '页面标题' })
  @Column({
    type: 'varchar',
    comment: '页面标题',
    length: 200,
    name: 'remark',
  })
  public remark: string;

  @ApiProperty({ description: '访问数量' })
  @Column({
    type: 'int',
    comment: '访问数量',
    default: 0,
    name: 'num',
  })
  public num: number;
}
