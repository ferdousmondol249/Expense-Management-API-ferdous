import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Expense, ExpenseSchema } from 'src/expense/schema/expense.schema';
import { CategoryModel, CategorySchema } from 'src/category/shema/category.schema';
import { ReportsController } from '../controller/report.controller';
import { ReportsService } from '../service/report.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Expense.name, schema: ExpenseSchema },
      { name: CategoryModel.name, schema: CategorySchema },
    ]),
  ],
  controllers: [ReportsController],
  providers: [ReportsService],
})
export class ReportsModule {}


