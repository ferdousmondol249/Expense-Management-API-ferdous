import { Document } from 'mongoose';

export interface Category extends Document {
  _id: string;
  name: string;
  slug: string;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}
