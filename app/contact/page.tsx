import PageLayout from "@/components/layout/PageLayout";

export const metadata = {
  title: "お問い合わせ | Lino-select",
  description:
    "Lino-selectへの商品に関するご質問、ご購入相談、その他お問い合わせはこちらから。",
};

export default function ContactPage() {
  return (
  <PageLayout>
    <section className="px-8 py-24">
      <div className="max-w-3xl mx-auto bg-white rounded-[32px] p-10 shadow-sm">

        <p className="text-[#B89B5E] tracking-[0.25em] font-semibold">
          CONTACT
        </p>

        <h1 className="text-4xl font-light text-[#243556] mt-4">
          お問い合わせ
        </h1>

        <p className="mt-6 leading-8 text-gray-600">
          商品についてのご質問、ご購入のご相談、その他お問い合わせはこちらからお願いいたします。
        </p>

        <div className="mt-10 space-y-5">
          <input
            type="text"
            placeholder="お名前"
            className="w-full border border-[#e6e1d7] rounded-2xl px-5 py-4 outline-none"
          />

          <input
            type="email"
            placeholder="メールアドレス"
            className="w-full border border-[#e6e1d7] rounded-2xl px-5 py-4 outline-none"
          />

          <textarea
            placeholder="お問い合わせ内容"
            rows={6}
            className="w-full border border-[#e6e1d7] rounded-2xl px-5 py-4 outline-none"
          />

          <button className="w-full bg-[#243556] text-white py-4 rounded-full hover:bg-[#1b2944] transition">
            送信する
          </button>
        </div>

        <p className="mt-6 text-sm text-gray-500">
          ※ 現在フォーム送信機能は準備中です。公開時にメール送信機能を接続します。
        </p>

      </div>
    </section>
  </PageLayout>
);
}