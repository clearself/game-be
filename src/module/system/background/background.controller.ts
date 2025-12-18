import { Controller, Get, Post, Body, Put, Param, Delete, Query, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBody } from '@nestjs/swagger';
import { BackgroundService } from './background.service';
import { CreateBackgroundDto, UpdateBackgroundDto, ListBackgroundDto } from './dto/index';
import { RequirePermission } from 'src/common/decorators/require-premission.decorator';

@ApiTags('背景管理')
@Controller('system/background')
export class BackgroundController {
  constructor(private readonly backgroundService: BackgroundService) {}

  @ApiOperation({
    summary: '背景管理-创建',
  })
  @ApiBody({
    type: CreateBackgroundDto,
    required: true,
  })
  @RequirePermission('system:background:add')
  @Post('/')
  create(@Body() createBackgroundDto: CreateBackgroundDto, @Request() req) {
    const user = req.user.user;
    return this.backgroundService.create(createBackgroundDto, user);
  }

  @ApiOperation({
    summary: '背景管理-列表',
  })
  @ApiBody({
    type: ListBackgroundDto,
    required: true,
  })
  @RequirePermission('system:background:query')
  @Get('/list')
  findAll(@Query() query: ListBackgroundDto) {
    return this.backgroundService.findAll(query);
  }

  @ApiOperation({
    summary: '背景管理-不分页列表',
  })
  @RequirePermission('system:background:query')
  @Get('/dropdown')
  findNoPageAll() {
    return this.backgroundService.findNoPageAll();
  }

  @ApiOperation({
    summary: '背景管理-详情',
  })
  @RequirePermission('system:background:query')
  @Get('/:id')
  findOne(@Param('id') id: string) {
    return this.backgroundService.findOne(+id);
  }

  @ApiOperation({
    summary: '背景管理-更新',
  })
  @ApiBody({
    type: UpdateBackgroundDto,
    required: true,
  })
  @RequirePermission('system:background:edit')
  @Put('/')
  update(@Body() updateBackgroundDto: UpdateBackgroundDto) {
    return this.backgroundService.update(updateBackgroundDto);
  }

  @ApiOperation({
    summary: '背景管理-删除',
  })
  @RequirePermission('system:background:remove')
  @Delete('/:ids')
  remove(@Param('ids') ids: string) {
    const menuIds = ids.split(',').map((id) => id);
    return this.backgroundService.remove(menuIds);
  }
}
