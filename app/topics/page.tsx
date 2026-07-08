import { topics } from "@/app/data/topics";
import PageLayout from "@/components/layout/PageLayout";

export const metadata = {
  title: "TOPICS | Lino-select",
  description:
    "Lino-selectからのお知らせ、韓国美容、セルフケアに関する特集をお届けします。",
};

export default function TopicsPage() {
  return (
  <PageLayout>
    <section className="px-8 py-24">
      <div className="max-w-5xl mx-auto">

        <p className="text-[#B89B5E] tracking-[0.25em] font-semibold">
          TOPICS
        </p>

        <h1 className="text-5xl font-light text-[#243556] mt-5">
          お知らせ・特集
        </h1>

        <div className="mt-12 space-y-6">
          {topics.map((topic) => (
            <article
              key={topic.id}
              className="bg-white rounded-[32px] p-8 shadow-sm border border-[#eee8dc]"
            >
              <div className="flex justify-between gap-6">
                <div>
                  <p className="text-sm text-[#B89B5E] font-semibold">
                    {topic.category}
                  </p>

                  <h2 className="text-2xl text-[#243556] mt-3">
                    {topic.title}
                  </h2>

                  <p className="mt-4 text-gray-600 leading-8">
                    {topic.description}
                  </p>
                </div>

                <p className="text-sm text-gray-400 whitespace-nowrap">
                  {topic.date}
                </p>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
</PageLayout>
  );
}