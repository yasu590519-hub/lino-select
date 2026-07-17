import { Product } from "@/types/product";
import {
  getWordPressProductBySlug,
  getWordPressProducts,
} from "@/lib/wordpress";

export async function getProducts(): Promise<Product[]> {
  return getWordPressProducts();
}

export async function getProductBySlug(
  slug: string
): Promise<Product | undefined> {
  return getWordPressProductBySlug(slug);
}