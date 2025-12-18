import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';
import { PageDto } from 'src/common/dto/index';
export class RecordsDto {
  @ApiProperty({ required: false, type: 'string', description: '上报记录id' })
  recordId: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ type: 'string', description: '上报页面路径' })
  path: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ type: 'string', description: '上报页面全路径' })
  url: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, type: 'string', description: '页面标题' })
  remark?: string;
}

export class ListRecordsDto extends PageDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, description: '页面标题' })
  remark?: string;
}
