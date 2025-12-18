import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ResultData } from 'src/common/utils/result';
import { SysRecordsEntity } from './entities/records.entity';
import { RecordsDto, ListRecordsDto } from './dto/index';
import { GenerateUUID } from 'src/common/utils/index';

@Injectable()
export class RecordsService {
  constructor(
    @InjectRepository(SysRecordsEntity)
    private readonly sysRecordsEntityRep: Repository<SysRecordsEntity>,
  ) {}

  async report(recordsDto: RecordsDto) {
    recordsDto.path = decodeURI(recordsDto.path);
    recordsDto.url = decodeURI(recordsDto.url);
    const existingRecord: any = await this.sysRecordsEntityRep.findOne({
      where: {
        path: recordsDto.path,
        delFlag: '0',
      },
    });

    const now = new Date();
    if (existingRecord) {
      // 数据已存在更新
      Object.assign(recordsDto, { num: existingRecord.num + 1, updateTime: now.toString() });
      await this.sysRecordsEntityRep.update({ recordId: existingRecord.recordId }, recordsDto);
      return ResultData.ok();
    } else {
      // 数据不存在插入
      const recordId = GenerateUUID();
      Object.assign(recordsDto, { num: 1, recordId: recordId, createTime: now.toString(), updateTime: now.toString() });
      await this.sysRecordsEntityRep.save(recordsDto);
      return ResultData.ok();
    }
  }

  async findAll(query: ListRecordsDto) {
    const entity = this.sysRecordsEntityRep.createQueryBuilder('entity');
    entity.where('entity.delFlag = :delFlag', { delFlag: '0' });

    if (query.remark) {
      entity.andWhere(`entity.remark LIKE "%${query.remark}%"`);
    }
    entity.addOrderBy('num', 'DESC');

    entity.skip(query.pageSize * (query.pageNum - 1)).take(query.pageSize);
    const [list, total] = await entity.getManyAndCount();

    return ResultData.ok({
      list,
      total,
    });
  }
}
