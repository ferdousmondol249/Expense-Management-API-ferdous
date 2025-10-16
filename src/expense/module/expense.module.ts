
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Expense, ExpenseSchema } from '../schema/expense.schema';
import { ExpenseController } from '../controller/expense.controller';
import { ExpenseService } from '../service/expense.service';


@Module({
  imports: [
    MongooseModule.forFeature([{ name: Expense.name, schema:ExpenseSchema }]),
  ],
  controllers: [ExpenseController],
  providers: [ExpenseService],
  exports: [ExpenseService],
})
export class ExpenseModule {}