import { Controller, Post, Body, Get, Query } from '@nestjs/common';
import { RequirePermission } from 'src/common/decorators/require-premission.decorator';
import { ApiResult } from 'src/common/decorators/api-result.decorator';
import { RecordsService } from './records.service';
import { SysRecordsEntity } from './entities/records.entity';
import { ApiTags, ApiOperation, ApiBody } from '@nestjs/swagger';
import { RecordsDto, ListRecordsDto } from './dto/index';
@ApiTags('Super UI-上报统计')
@Controller('report/super')
export class RecordsController {
  constructor(private readonly recordsService: RecordsService) {}

  @ApiOperation({
    summary: '页面上报接口',
  })
  @ApiBody({
    type: RecordsDto,
    required: true,
  })
  @ApiResult()
  @Post()
  async report(@Body() recordsDto: RecordsDto) {
    return await this.recordsService.report(recordsDto);
  }

  @ApiOperation({
    summary: 'Super UI-可视化列表接口',
  })
  @ApiResult(SysRecordsEntity, true, true)
  @RequirePermission('report:super:query')
  @Get('/list')
  findAll(@Query() query: ListRecordsDto) {
    return this.recordsService.findAll(query);
  }
}
