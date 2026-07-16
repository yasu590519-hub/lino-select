import Link from "next/link";
import PageLayout from "@/components/layout/PageLayout";
import { getWordPressTopics } from "@/lib/wordpress";

export const metadata = {
  title: "TOPICS | Lino-select",
  description:
    "Lino-selectからのお知らせや、毎日のセルフケアに役立つ情報をお届けします。",
};

export default async function TopicsPage() {
  const topics = await getWordPressTopics();

  return (
    <PageLayout>
      <section className="bg-[#F8F6F2] px-6 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="font-semibold tracking-[0.25em] text-[#B89B5E]">
            TOPICS
          </p>

          <h1 className="mt-4 text-4xl font-light text-[#243556] md:text-6xl">
            毎日を心地よくするヒント
          </h1>

          <p className="mt-6 max-w-2xl leading-8 text-[#667085]">
            Lino-selectからのお知らせや、商品、セルフケアに関する情報を
            お届けします。
          </p>

          {topics.length === 0 ? (
            <div className="mt-12 rounded-[32px] bg-white p-10 text-[#667085]">
              TOPICSは現在準備中です。
            </div>
          ) : (
            <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              {topics.map((topic) => (
                <article
                  key={topic.id}
                  className="overflow-hidden rounded-[32px] bg-white shadow-sm"
                >
                  <Link href={`/topics/${topic.slug}`}>
                    <div className="aspect-[4/3] overflow-hidden bg-[#F0ECE4]">
                      <img
                        src={topic.image}
                        alt={topic.title}
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      />
                    </div>
                  </Link>

                  <div className="p-7">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-sm font-semibold text-[#B56F3B]">
                        {topic.category}
                      </span>

                      <time className="text-sm text-[#8A8A8A]">
                        {new Date(topic.date).toLocaleDateString("ja-JP")}
                      </time>
                    </div>

                    <h2 className="mt-4 text-2xl font-semibold leading-snug text-[#243556]">
                      <Link
                        href={`/topics/${topic.slug}`}
                        className="hover:text-[#B89B5E] transition"
                      >
                        {topic.title}
                      </Link>
                    </h2>

                    <p className="mt-4 line-clamp-3 leading-7 text-[#667085]">
                      {topic.description}
                    </p>

                    <Link
                      href={`/topics/${topic.slug}`}
                      className="mt-6 inline-block font-semibold text-[#B89B5E] transition hover:text-[#8C733E]"
                    >
                      詳しく見る →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  );
}