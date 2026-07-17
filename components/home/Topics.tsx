import Link from "next/link";
import { Topic } from "@/types/topic";

type Props = {
  topics: Topic[];
};

export default function Topics({ topics }: Props) {
  const displayedTopics = topics.slice(0, 3);

  return (
    <section className="bg-[#FBF9F5] px-6 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* 見出し部分 */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p
              className="text-sm font-bold tracking-[0.3em]"
              style={{
                color: "#B58A3B",
                opacity: 1,
              }}
            >
              TOPICS
            </p>

            <h2
              className="mt-5 text-4xl font-medium leading-tight tracking-[-0.02em] md:text-5xl"
              style={{
                color: "#243556",
                opacity: 1,
              }}
            >
              毎日を心地よくするヒント
            </h2>

            <p
              className="mt-6 max-w-2xl text-base font-medium leading-8 md:text-lg"
              style={{
                color: "#4B5563",
                opacity: 1,
              }}
            >
              Lino-selectからのお知らせや、商品、セルフケアに関する情報を
              お届けします。
            </p>
          </div>

          <Link
            href="/topics"
            className="text-sm font-bold transition hover:opacity-70"
            style={{
              color: "#B56F3B",
              opacity: 1,
            }}
          >
            TOPICS一覧を見る →
          </Link>
        </div>

        {/* 記事一覧 */}
        {displayedTopics.length === 0 ? (
          <div
            className="mt-14 rounded-[32px] bg-white p-10 font-medium"
            style={{
              color: "#4B5563",
              opacity: 1,
            }}
          >
            TOPICSは現在準備中です。
          </div>
        ) : (
          <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {displayedTopics.map((topic) => (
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

                  <h3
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
                  </h3>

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
  );
}