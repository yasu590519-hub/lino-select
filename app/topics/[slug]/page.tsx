import type { Metadata } from "next";
import PageLayout from "@/components/layout/PageLayout";
import { getWordPressTopicBySlug } from "@/lib/wordpress";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const topic = await getWordPressTopicBySlug(slug);

  if (!topic) {
    return {
      title: "記事が見つかりません | Lino-select",
    };
  }

  return {
    title: `${topic.title} | Lino-select`,
    description: topic.description,
  };
}

export default async function TopicDetailPage({ params }: Props) {
  const { slug } = await params;
  const topic = await getWordPressTopicBySlug(slug);

  if (!topic) {
    return (
      <PageLayout>
        <section className="px-6 py-20 md:px-8 md:py-24">
          <div className="mx-auto max-w-4xl text-[#243556]">
            記事が見つかりません。
          </div>
        </section>
      </PageLayout>
    );
  }

  return (
  <PageLayout>
    <article className="bg-[#FBF9F5] px-6 py-14 md:px-8 md:py-20">
      <div className="mx-auto max-w-5xl">
        <nav
          className="flex flex-wrap items-center gap-2 text-sm font-medium"
          style={{
            color: "#525866",
            opacity: 1,
          }}
        >
          <span style={{ color: "#525866", opacity: 1 }}>TOP</span>

          <span style={{ color: "#9A9287", opacity: 1 }}>›</span>

          <span style={{ color: "#525866", opacity: 1 }}>TOPICS</span>

          <span style={{ color: "#9A9287", opacity: 1 }}>›</span>

          <span style={{ color: "#243556", opacity: 1 }}>
            {topic.title}
          </span>
        </nav>

        <div className="mt-12 flex flex-wrap items-center gap-5">
              <span
                className="font-semibold"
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
                  color: "#525866",
                  opacity: 1,
                }}
              >
                {new Date(topic.date).toLocaleDateString("ja-JP")}
              </time>
            </div>

        <h1 className="mt-7 text-4xl font-medium leading-[1.35] tracking-[-0.02em] text-[#243556] md:text-6xl">
          {topic.title}
        </h1>

        {topic.description && (
          <p
            className="mt-7 max-w-3xl text-lg font-medium leading-9 md:text-xl"
            style={{
              color: "#3F4654",
              opacity: 1,
            }}
          >
            {topic.description}
          </p>
        )}

        <div className="mt-12 max-w-4xl overflow-hidden rounded-[32px] bg-white">
          <img
            src={topic.image}
            alt={topic.title}
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

       <div
          className="
            mt-12 max-w-3xl
            text-[17px] font-medium leading-[2]
            [&_p]:mb-7
            [&_h2]:mb-5 [&_h2]:mt-12
            [&_h2]:text-3xl [&_h2]:font-semibold
            [&_h2]:text-[#243556]
            [&_h3]:mb-4 [&_h3]:mt-10
            [&_h3]:text-2xl [&_h3]:font-semibold
            [&_h3]:text-[#243556]
            [&_a]:font-semibold [&_a]:text-[#B56F3B]
            [&_strong]:font-bold [&_strong]:text-[#243556]
            [&_ul]:mb-7 [&_ul]:list-disc [&_ul]:pl-7
            [&_ol]:mb-7 [&_ol]:list-decimal [&_ol]:pl-7
            [&_li]:mb-2
          "
          style={{
            color: "#343A46",
            opacity: 1,
          }}
          dangerouslySetInnerHTML={{
            __html: topic.content,
          }}
        />
      </div>
    </article>
  </PageLayout>
);
}