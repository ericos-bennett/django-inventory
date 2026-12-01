export type Category = {
  id: number;
  name: string;
};

export type Tag = {
  id: number;
  name: string;
};

export type Product = {
  id: number;
  name: string;
  description: string;
  category: Category;
  tags: Tag[];
};
