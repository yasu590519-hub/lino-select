import { getWordPressProducts } from "@/lib/wordpress";

export default async function WordPressTestPage() {
  const products = await getWordPressProducts();

  return (
    <main className="min-h-screen bg-[#F8F6F2] px-6 py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-[#243556]">
          WordPress商品テスト
        </h1>

        <pre className="mt-8 overflow-auto rounded-2xl bg-white p-6 text-sm">
          {JSON.stringify(products, null, 2)}
        </pre>
      </div>
    </main>
  );
}