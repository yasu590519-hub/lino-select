import { Product } from "@/types/product";
import { getWordPressProducts } from "@/lib/wordpress";

export async function getProducts(): Promise<Product[]> {
  return getWordPressProducts();
}

export async function getProductById(
  id: number
): Promise<Product | undefined> {
  const products = await getWordPressProducts();

  return products.find((product) => product.id === id);
}