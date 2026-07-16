export type Product = {
  id: number;
  slug: string;
  name: string;
  price: number;
  image: string;
  category: string;
  catch: string;
  description: string;
  story: string;
  tags: string[];
  isFeatured: boolean;
};