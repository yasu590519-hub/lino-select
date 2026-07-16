import HomeClient from "@/components/home/HomeClient";
import {
  getWordPressProducts,
  getWordPressTopics,
} from "@/lib/wordpress";

export default async function Home() {
  const [products, topics] = await Promise.all([
    getWordPressProducts(),
    getWordPressTopics(),
  ]);

  return (
    <HomeClient
      products={products}
      topics={topics}
    />
  );
}