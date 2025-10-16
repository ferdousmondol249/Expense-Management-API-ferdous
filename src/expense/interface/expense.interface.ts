export interface IExpense {
  _id: string;
  title: string;
  amount: number;
  date: string;
  category: {
    _id: string;
    name: string;
  };
  createdAt: string;
  updatedAt: string;
}
