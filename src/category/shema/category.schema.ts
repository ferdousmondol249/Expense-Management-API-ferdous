import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
const mongooseDelete = require('mongoose-delete');

@Schema({ timestamps: true })
export class CategoryModel extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  slug: string;

  @Prop({ default: false })
  isDeleted: boolean;
}

export const CategorySchema = SchemaFactory.createForClass(CategoryModel);

CategorySchema.pre('save', function (next) {
  if (!this.slug && this.name) {
    this.slug = this.name.toLowerCase().trim().replace(/\s+/g, '-');
  }
  next();
});

CategorySchema.plugin(mongooseDelete, { deletedAt: true, overrideMethods: 'all' });
