// src/reports/reports.service.ts
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Expense, ExpenseDocument } from 'src/expense/schema/expense.schema';
import { Category } from 'src/category/interfaces/category.interface';

@Injectable()
export class ReportsService {
  constructor(
    @InjectModel(Expense.name) private expenseModel: Model<ExpenseDocument>,
    @InjectModel('CategoryModel')
        private readonly categoryModel: Model<Category>,
  ) {}

 async getMonthlySummary(
  month?: number,
  year?: number,
  page: number = 1,
  pageSize: number = 10,
) {
  const now = new Date();
  if (!month) month = now.getMonth() + 1;
  if (!year) year = now.getFullYear();

  const start = new Date(year, month - 1, 1, 0, 0, 0, 0);
  const end = new Date(year, month, 1, 0, 0, 0, 0);

  const skip = (page - 1) * pageSize;

  const aggregation = [
    { $match: { date: { $gte: start, $lt: end } } },
    { $group: { _id: '$category', total: { $sum: '$amount' } } },
    {
      $lookup: {
        from: 'categorymodels',
        localField: '_id',
        foreignField: '_id',
        as: 'category',
      },
    },
    { $unwind: '$category' },
    {
      $project: {
        _id: 0,
        categoryId: '$category._id',
        categoryName: '$category.name',
        total: 1,
      },
    },
    { $skip: skip },
    { $limit: pageSize },
  ];

  const [data, totalCountResult] = await Promise.all([
    this.expenseModel.aggregate(aggregation),
    this.expenseModel.aggregate([
      { $match: { date: { $gte: start, $lt: end } } },
      { $group: { _id: '$category', total: { $sum: '$amount' } } },
      { $count: 'total' },
    ]),
  ]);

  const total = totalCountResult[0]?.total || 0;

  const grandTotal = data.reduce((sum, r) => sum + r.total, 0);

  return {
    data,
    meta: {
      month,
      year,
      page,
      pageSize,
      total,
      totalPages: Math.ceil(total / pageSize),
      grandTotal,
    },
  };
}


}
