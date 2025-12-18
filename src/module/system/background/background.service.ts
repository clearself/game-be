import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { ResultData } from 'src/common/utils/result';
import { SysBackgroundEntity } from './entities/background.entity';
import { CreateBackgroundDto, UpdateBackgroundDto, ListBackgroundDto } from './dto/index';

@Injectable()
export class BackgroundService {
  constructor(
    @InjectRepository(SysBackgroundEntity)
    private readonly sysBackgroundEntityRep: Repository<SysBackgroundEntity>,
  ) {}
  async create(createBackgroundDto: CreateBackgroundDto, user: any) {
    if (!createBackgroundDto.name) {
      return ResultData.fail(500, '背景名称字段不能为空');
    }
    if (!createBackgroundDto.code) {
      return ResultData.fail(500, '背景值字段不能为空');
    }
    const now = new Date();
    Object.assign(createBackgroundDto, { createBy: user.userName, createTime: now.toString() });
    await this.sysBackgroundEntityRep.save(createBackgroundDto);
    return ResultData.ok();
  }

  async findAll(query: ListBackgroundDto) {
    const entity = this.sysBackgroundEntityRep.createQueryBuilder('entity');
    entity.where('entity.delFlag = :delFlag', { delFlag: '0' });

    if (query.name) {
      entity.andWhere(`entity.name LIKE "%${query.name}%"`);
    }

    if (query.code) {
      entity.andWhere(`entity.code LIKE "%${query.code}%"`);
    }

    if (query.type) {
      entity.andWhere('entity.type = :type', { type: query.type });
    }
    if (query.orderByColumn && query.isAsc) {
      entity.addOrderBy(query.orderByColumn, query.isAsc === 'descending' ? 'DESC' : 'ASC');
    }
    if (query.pageSize && query.pageNum) {
      entity.skip(query.pageSize * (query.pageNum - 1)).take(query.pageSize);
    }
    const [list, total] = await entity.getManyAndCount();

    return ResultData.ok({
      list,
      total,
    });
  }

  async findNoPageAll() {
    const entity = this.sysBackgroundEntityRep.createQueryBuilder('entity');
    entity.where('entity.delFlag = :delFlag', { delFlag: '0' });
    entity.select(['entity.backgroundId', 'entity.name', 'entity.type', 'entity.code']);
    const list = await entity.getMany();
    console.log(list, 'list');
    return ResultData.ok(list);
  }

  async findOne(backgroundId: number) {
    const res = await this.sysBackgroundEntityRep.findOne({
      where: {
        backgroundId: backgroundId,
        delFlag: '0',
      },
    });
    return ResultData.ok(res);
  }

  async update(updateBackgroundDto: UpdateBackgroundDto) {
    if (!updateBackgroundDto.name) {
      return ResultData.fail(500, '背景名称字段不能为空');
    }
    if (!updateBackgroundDto.code) {
      return ResultData.fail(500, '背景编码字段不能为空');
    }
    const res = await this.sysBackgroundEntityRep.update({ backgroundId: updateBackgroundDto.backgroundId }, updateBackgroundDto);
    return ResultData.ok(res);
  }

  async remove(backgroundIds: string[]) {
    const data = await this.sysBackgroundEntityRep.delete(
      { backgroundId: In(backgroundIds) },
      // {
      //   delFlag: '1',
      // },
    );
    return ResultData.ok(data);
  }
}
