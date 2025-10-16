import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import appConfig from './config/appConfig';
import dbConfig from './config/dbConfig';
import { CategoryModule } from './category/module/category.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ExpenseModule } from './expense/module/expense.module';
import { ReportsModule } from './report/module/report.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, dbConfig],
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('database.uri'),
      }),
    }),
    CategoryModule,
    ExpenseModule,
    ReportsModule
    
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
