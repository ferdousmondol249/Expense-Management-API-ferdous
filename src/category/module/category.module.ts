import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CategoryController } from '../controller/category.controller';
import { CategoryService } from '../service/category.service';
import { CategoryModel, CategorySchema } from '../shema/category.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: CategoryModel.name, schema: CategorySchema }]),
  ],
  controllers: [CategoryController],
  providers: [CategoryService],
  exports: [CategoryService],
})
export class CategoryModule {}
