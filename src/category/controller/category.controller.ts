import { Controller, Post, Body, Get, Query } from '@nestjs/common';
import { CategoryService } from '../service/category.service';
import { CreateCategoryDto } from '../dto/category.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { ResponsePayload } from 'src/common/dto/response-payload.dto';
@Controller('category')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Post()
  createCategory(@Body() data: CreateCategoryDto) {

    return this.categoryService.addCategory(data);
  }
  
  @Get()
  async getCategory(@Query() pagination: PaginationDto):Promise<ResponsePayload<any>>{
    const { page, pageSize } = pagination;
  const result = await this.categoryService.getAllCategory(page, pageSize);

  return {
    status: 'success',
    message: 'Categories fetched successfully',
    data: result.data,
    meta: result.meta,
  };
  }


}
