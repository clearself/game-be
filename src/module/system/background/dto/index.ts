import { IsString, IsEnum, Length, IsOptional, IsBoolean, IsNumber, IsNumberString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PagingDto } from 'src/common/dto/index';

export class CreateBackgroundDto {
  @ApiProperty({ required: true })
  @IsString()
  @Length(0, 200)
  name: string;

  @ApiProperty({ required: true })
  @IsString()
  @Length(0, 64)
  code: string;

  @ApiProperty({ required: true })
  @IsOptional()
  @IsString()
  type: string;
}

export class UpdateBackgroundDto extends CreateBackgroundDto {
  @ApiProperty({
    required: true,
  })
  @IsNumber()
  backgroundId: number;
}

export class ListBackgroundDto extends PagingDto {
  @ApiProperty({ description: '背景名称' })
  @IsOptional()
  @IsString()
  @Length(0, 200)
  name?: string;

  @ApiProperty({ description: '背景值' })
  @IsOptional()
  @IsString()
  @Length(0, 64)
  code?: string;

  @ApiProperty({ description: '背景类型' })
  @IsOptional()
  @IsString()
  type?: string;
}
