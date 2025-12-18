import { Module, Global } from '@nestjs/common';
import * as path from 'path';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { RedisClientOptions } from '@liaoliaots/nestjs-redis';
import configuration from './config/index';
import { HttpModule } from '@nestjs/axios';
import { APP_GUARD } from '@nestjs/core';
import { JwtAuthGuard } from 'src/common/guards/auth.guard';
import { PermissionGuard } from 'src/common/guards/permission.guard';
import { RolesGuard } from './common/guards/roles.guard';
//
import { AcceptLanguageResolver, I18nModule, CookieResolver, HeaderResolver, QueryResolver } from 'nestjs-i18n';

import { AuthModule } from './module/system/auth/auth.module';
import { UserModule } from './module/system/user/user.module';
import { ToolModule } from './module/system/tool/tool.module';
import { DeptModule } from './module/system/dept/dept.module';
import { DictModule } from './module/system/dict/dict.module';
import { MenuModule } from './module/system/menu/menu.module';
import { RoleModule } from './module/system/role/role.module';
import { PostModule } from './module/system/post/post.module';
import { BackgroundModule } from './module/system/background/background.module';
import { SysConfigModule } from './module/system/config/config.module';
import { NoticeModule } from './module/system/notice/notice.module';
import { MainModule } from './module/main/main.module';
import { RedisModule } from './module/redis/redis.module';
import { CacheModule } from './module/monitor/cache/cache.module';
import { LoginlogModule } from './module/monitor/loginlog/loginlog.module';
import { OperlogModule } from './module/monitor/operlog/operlog.module';
import { AxiosModule } from './module/axios/axios.module';
import { OnlineModule } from './module/monitor/online/online.module';
import { ServerModule } from './module/monitor/server/server.module';
import { UploadModule } from './module/upload/upload.module';

import { SocketTestModule } from './module/socket-test/socket-test.module';
import { PdfModule } from './module/pdf/pdf.module';
import { RecordsModule } from './module/records/records.module';
@Global()
@Module({
  imports: [
    // 配置模块
    ConfigModule.forRoot({
      cache: true,
      load: [configuration],
      isGlobal: true,
    }),
    // 数据库
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        return {
          type: 'mysql',
          entities: [`${__dirname}/**/*.entity{.ts,.js}`],
          autoLoadEntities: true,
          keepConnectionAlive: true,
          timezone: '+08:00',
          ...config.get('db.mysql'),
        } as TypeOrmModuleOptions;
      },
    }),
    // redis
    RedisModule.forRootAsync(
      {
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (config: ConfigService) => {
          return {
            closeClient: true,
            readyLog: true,
            errorLog: true,
            config: config.get<RedisClientOptions>('redis'),
          };
        },
      },
      true,
    ),
    // 配置国际化模块
    I18nModule.forRoot({
      // 设置默认语言为英语
      fallbackLanguage: 'en',
      // 配置语言文件加载选项
      loaderOptions: {
        // 设置语言文件的路径
        path: path.join(__dirname, '/i18n/'),
        // 启用文件监视，自动重载语言文件
        watch: true,
      },
      // 配置语言解析器
      resolvers: [
        // 解析 URL 查询参数中的语言设置，支持 "lang" 和 "l" 参数
        new QueryResolver(['lang', 'l']),
        // 解析 HTTP 头部中的自定义语言设置，支持 "x-custom-lang" 头部
        new HeaderResolver(['x-custom-lang']),
        // 解析 Cookie 中的语言设置，支持 "lang" Cookie
        new CookieResolver(['lang']),
        // 解析请求头中的 Accept-Language 设置
        AcceptLanguageResolver,
      ],
    }),
    HttpModule,
    AuthModule,
    UserModule,
    ToolModule,
    DeptModule,
    DictModule,
    MenuModule,
    RoleModule,
    PostModule,
    BackgroundModule,
    SysConfigModule,
    NoticeModule,
    MainModule,
    CacheModule,
    LoginlogModule,
    OperlogModule,
    AxiosModule,
    OnlineModule,
    ServerModule,
    UploadModule,
    SocketTestModule,
    PdfModule,
    RecordsModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
    {
      provide: APP_GUARD,
      useClass: PermissionGuard,
    },
  ],
})
export class AppModule {}
