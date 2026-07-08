import PageLayout from "@/components/layout/PageLayout";

export const metadata = {
  title: "ご購入について | Lino-select",
  description:
    "Lino-selectの商品購入、決済方法、ご注文の流れについてご案内します。",
};

export default function CheckoutPage() {
  return (
  <PageLayout>
    <section className="px-8 py-24">
      <div className="max-w-3xl mx-auto bg-white rounded-[32px] p-10 shadow-sm">

        <p className="text-[#B89B5E] tracking-[0.25em] font-semibold">
          CHECKOUT
        </p>

        <h1 className="text-4xl font-light text-[#243556] mt-4">
          ご購入について
        </h1>

        <p className="mt-6 leading-8 text-gray-600">
          現在、Lino-selectでは楽天決済でのご購入導線を準備しています。
          <br />
          決済ページの準備が整うまでは、お問い合わせよりご注文・ご相談を承ります。
        </p>

        <div className="mt-8 rounded-3xl bg-[#F8F6F2] p-6">
          <h2 className="text-xl font-semibold text-[#243556]">
            ご注文の流れ
          </h2>

          <ol className="mt-4 space-y-3 text-gray-600 list-decimal list-inside">
            <li>商品をカートに追加</li>
            <li>お問い合わせより購入希望商品をご連絡</li>
            <li>在庫・お支払い方法をご案内</li>
            <li>決済確認後、商品を発送</li>
          </ol>
        </div>

        <a
          href="/contact"
          className="inline-block mt-8 bg-[#243556] text-white px-8 py-4 rounded-full hover:bg-[#1b2944] transition"
        >
          お問い合わせへ
        </a>

      </div>
    </section>
</PageLayout>
  );
}