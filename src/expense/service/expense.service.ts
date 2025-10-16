
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Expense } from '../schema/expense.schema';
import { ExpenseDocument } from '../schema/expense.schema';
import { Model, Types } from 'mongoose';
import { CreateExpenseDto } from '../dto/expense.dto';

@Injectable()
export class ExpenseService {
  constructor(
    @InjectModel(Expense.name) private expenseModel: Model<ExpenseDocument>,
  ) {}


  async createExpense(createExpenseDto: CreateExpenseDto): Promise<ExpenseDocument> {
    const expense = new this.expenseModel({
      ...createExpenseDto,
      category: new Types.ObjectId(createExpenseDto.category),
    });
    return expense.save();
  }

  async getExpenses(
  month?: number,
  categoryId?: string,
  page: number = 1,
  pageSize: number = 10,
) {
  const filter: any = {};

  if (month) {
    const start = new Date();
    start.setMonth(month - 1, 1);
    start.setHours(0, 0, 0, 0);

    const end = new Date(start);
    end.setMonth(start.getMonth() + 1);

    filter.date = { $gte: start, $lt: end };
  }

  if (categoryId) {
    filter.category = new Types.ObjectId(categoryId);
  }

  const skip = (page - 1) * pageSize;

  const [data, total] = await Promise.all([
    this.expenseModel.find(filter).skip(skip).limit(pageSize).populate('category').exec(),
    this.expenseModel.countDocuments(filter),
  ]);

  return {
    data,
    meta: {
      page,
      pageSize,
      total,
      totalPages: Math.ceil(total / pageSize),
    },
  };
}




 

}