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
      <main className="bg-[#FBF9F5]">
        {/* ファーストビュー */}
        <section className="border-b border-[#E8E2D8] px-6 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-7xl">
            <nav
              className="flex flex-wrap items-center gap-2 text-sm font-medium"
              style={{
                color: "#525866",
                opacity: 1,
              }}
            >
              <Link href="/" className="transition hover:opacity-70">
                TOP
              </Link>

              <span style={{ color: "#9A9287", opacity: 1 }}>›</span>

              <span style={{ color: "#243556", opacity: 1 }}>
                TOPICS
              </span>
            </nav>

            <p
              className="mt-12 text-sm font-bold tracking-[0.3em]"
              style={{
                color: "#B58A3B",
                opacity: 1,
              }}
            >
              TOPICS
            </p>

            <h1
              className="mt-5 text-4xl font-medium leading-tight tracking-[-0.02em] md:text-6xl"
              style={{
                color: "#243556",
                opacity: 1,
              }}
            >
              毎日を心地よくするヒント
            </h1>

            <p
              className="mt-7 max-w-2xl text-base font-medium leading-8 md:text-lg"
              style={{
                color: "#4B5563",
                opacity: 1,
              }}
            >
              Lino-selectからのお知らせや、商品、セルフケアに関する情報を
              お届けします。
            </p>
          </div>
        </section>

        {/* 記事一覧 */}
        <section className="px-6 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-7xl">
            {topics.length === 0 ? (
              <div
                className="rounded-[32px] bg-white p-10 font-medium"
                style={{
                  color: "#4B5563",
                  opacity: 1,
                }}
              >
                TOPICSは現在準備中です。
              </div>
            ) : (
              <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                {topics.map((topic) => (
                  <article
                    key={topic.id}
                    className="overflow-hidden rounded-[32px] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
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
                        <span
                          className="text-sm font-bold"
                          style={{
                            color: "#B56F3B",
                            opacity: 1,
                          }}
                        >
                          {topic.category}
                        </span>

                        <time
                          className="text-sm font-medium"
                          style={{
                            color: "#667085",
                            opacity: 1,
                          }}
                        >
                          {new Date(topic.date).toLocaleDateString("ja-JP")}
                        </time>
                      </div>

                      <h2
                        className="mt-5 text-2xl font-semibold leading-snug"
                        style={{
                          color: "#243556",
                          opacity: 1,
                        }}
                      >
                        <Link
                          href={`/topics/${topic.slug}`}
                          className="transition hover:opacity-70"
                        >
                          {topic.title}
                        </Link>
                      </h2>

                      <p
                        className="mt-4 line-clamp-3 font-medium leading-7"
                        style={{
                          color: "#4B5563",
                          opacity: 1,
                        }}
                      >
                        {topic.description}
                      </p>

                      <Link
                        href={`/topics/${topic.slug}`}
                        className="mt-6 inline-block font-bold transition hover:opacity-70"
                        style={{
                          color: "#B58A3B",
                          opacity: 1,
                        }}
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
      </main>
    </PageLayout>
  );
}