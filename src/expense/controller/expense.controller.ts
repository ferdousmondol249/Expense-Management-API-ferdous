
import { Controller, Post, Get, Body, Query } from '@nestjs/common';
import { ExpenseService } from '../service/expense.service';
import { ExpenseDocument } from '../schema/expense.schema';
import { CreateExpenseDto, ExpensesQueryDto } from '../dto/expense.dto';
import { ResponsePayload } from 'src/common/dto/response-payload.dto';
@Controller('expenses')
export class ExpenseController {
  constructor(private readonly expenseService: ExpenseService) {}

  @Post()
  async createExpense(@Body() createExpenseDto: CreateExpenseDto): Promise<ExpenseDocument> {
    return this.expenseService.createExpense(createExpenseDto);
  }



  @Get()
  async getExpenses(@Query() query: ExpensesQueryDto): Promise<ResponsePayload<any>> {
    const { month, category, page = 1, pageSize = 10 } = query;

    const result = await this.expenseService.getExpenses(month, category, page, pageSize);

    return {
      status: 'success',
      message: 'Expenses fetched successfully',
      data: result.data,
      meta: result.meta,
    };
  }



}