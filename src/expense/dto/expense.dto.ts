import { IsNotEmpty, IsString, IsNumber, IsDateString, IsOptional, } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateExpenseDto {
  @IsNotEmpty()
  @IsString()
  title: string;

  @IsNotEmpty()
  @IsNumber()
  @Type(() => Number)
  amount: number;

  @IsNotEmpty()
  @IsDateString()
  date: string;

  @IsNotEmpty()
  @IsString()
  category: string; 
}


export class ExpensesQueryDto {
  @IsOptional()
  @Type(() => Number)
  month?: number;

  @IsOptional()
  category?: string;

  @IsOptional()
  @Type(() => Number)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  pageSize?: number = 10;
}