import Link from "next/link";
import { Topic } from "@/types/topic";

type Props = {
  topics: Topic[];
};

export default function Topics({ topics }: Props) {
  const displayedTopics = topics.slice(0, 3);

  return (
    <section className="px-6 py-20 md:px-8 md:py-28">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-semibold tracking-[0.25em] text-[#B89B5E]">
              TOPICS
            </p>

            <h2 className="mt-4 text-3xl font-light text-[#243556] md:text-5xl">
              毎日を心地よくするヒント
            </h2>
          </div>

          <Link
            href="/topics"
            className="text-sm font-semibold text-[#243556] hover:text-[#B89B5E] transition"
          >
            TOPICS一覧を見る →
          </Link>
        </div>

        {displayedTopics.length === 0 ? (
          <div className="mt-12 rounded-[32px] bg-white p-10 text-[#6B7280]">
            TOPICSは現在準備中です。
          </div>
        ) : (
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {displayedTopics.map((topic) => (
              <article
                key={topic.id}
                className="overflow-hidden rounded-[32px] bg-white shadow-sm"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F0ECE4]">
                  <img
                    src={topic.image}
                    alt={topic.title}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>

                <div className="p-7">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm font-semibold text-[#B56F3B]">
                      {topic.category}
                    </span>

                    <time className="text-sm text-[#8A8A8A]">
                      {new Date(topic.date).toLocaleDateString("ja-JP")}
                    </time>
                  </div>

                  <h3 className="mt-4 text-2xl font-semibold leading-snug text-[#243556]">
                    {topic.title}
                  </h3>

                  <p className="mt-4 line-clamp-3 leading-7 text-[#667085]">
                    {topic.description}
                  </p>

                  <Link
                      href={`/topics/${topic.slug}`}
                      className="..."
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