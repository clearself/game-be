import { IsString, IsJSON, IsEnum, IsPhoneNumber, IsArray, Min, Length, IsOptional, IsBoolean, IsNumber, IsNumberString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PagingDto } from 'src/common/dto/index';

export enum StatusEnum {
  STATIC = '0',
  DYNAMIC = '1',
}

export class CreatePostDto {
  @ApiProperty({ required: true })
  @IsString()
  @Length(0, 50)
  postName: string;

  @ApiProperty({ required: true })
  @IsString()
  @Length(0, 64)
  postCode: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @IsEnum(StatusEnum)
  status?: string;

  @ApiProperty({
    required: false,
  })
  @IsOptional()
  @IsString()
  @Length(0, 500)
  remark?: string;
}

export class UpdatePostDto extends CreatePostDto {
  @ApiProperty({
    required: true,
  })
  @IsNumber()
  postId: number;
}

export class ListPostDto extends PagingDto {
  @ApiProperty({ required: true })
  @IsOptional()
  @IsString()
  @Length(0, 50)
  postName: string;

  @ApiProperty({ required: true })
  @IsOptional()
  @IsString()
  @Length(0, 64)
  postCode: string;

  @ApiProperty({ required: true })
  @IsOptional()
  @IsString()
  @IsEnum(StatusEnum)
  status: string;
}
