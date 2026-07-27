export type Product = {
  id: number;
  slug: string;
  name: string;
  price: number;
  category: string;
  catch: string;
  description: string;
  story: string;
  image: string;
  tags: string[];
  isFeatured: boolean;
};