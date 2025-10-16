import { ConflictException, Injectable } from '@nestjs/common';
import { CreateCategoryDto } from '../dto/category.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Category } from '../interfaces/category.interface';

@Injectable()
export class CategoryService {
  constructor(
    @InjectModel('CategoryModel')
    private readonly categoryModel: Model<Category>,
  ) {}

  async addCategory(data: CreateCategoryDto): Promise<Category> {
    const { name } = data;
    const slug = name.toLowerCase().trim().replace(/\s+/g, '-');

    const existing = await this.categoryModel.findOne({ slug });
    if (existing) {
      throw new ConflictException(`Category is alreay exist`)}

    const newCategory = new this.categoryModel({
      ...data,
      slug,
    });

    return await newCategory.save();
  }

  async getAllCategory(page: number = 1, pageSize: number = 10) {
  const skip = (page - 1) * pageSize;

  const [categories, total] = await Promise.all([
    this.categoryModel.find().skip(skip).limit(pageSize).exec(),
    this.categoryModel.countDocuments(),
  ]);

  return {
    data: categories,
    meta: {
      page,
      pageSize,
      total,
      totalPages: Math.ceil(total / pageSize),
    },
  };
}



  
}

