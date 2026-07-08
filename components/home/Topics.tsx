export default function Topics() {
  const topics = [
    {
      title: "母の日ギフト特集",
      date: "2026.05.01",
      image:
        "https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=900",
    },
    {
      title: "人気の美容アイテムをご紹介",
      date: "2026.04.20",
      image:
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=900",
    },
    {
      title: "自分へのご褒美特集",
      date: "2026.04.10",
      image:
        "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=900",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-28">

      <div className="flex justify-between items-end mb-12">

        <div>

          <p className="text-[#e18546] tracking-[0.3em] font-semibold">
            TOPICS
          </p>

          <h2 className="text-5xl font-bold text-[#262236] mt-3">
            最新情報
          </h2>

        </div>

        <button className="text-[#3d4f7e] font-semibold hover:underline">
          すべて見る →
        </button>

      </div>

      <div className="grid md:grid-cols-3 gap-8">

        {topics.map((topic) => (

          <div
            key={topic.title}
            className="bg-white rounded-[32px] overflow-hidden shadow hover:shadow-2xl transition cursor-pointer"
          >

            <img
              src={topic.image}
              alt={topic.title}
              className="aspect-[4/3] w-full object-cover"
            />

            <div className="p-8">

              <p className="text-sm text-gray-500">
                {topic.date}
              </p>

              <h3 className="mt-4 text-2xl font-bold text-[#262236]">
                {topic.title}
              </h3>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}