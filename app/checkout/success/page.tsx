"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import PageLayout from "@/components/layout/PageLayout";
import { useCart } from "@/context/CartContext";

type CheckoutSession = {
  id: string;
  status: string | null;
  paymentStatus: string;
  customerEmail: string | null;
  customerName: string | null;
  amountTotal: number | null;
  currency: string | null;
};

type PageStatus = "loading" | "success" | "error";

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const { clearCart } = useCart();

  const [pageStatus, setPageStatus] = useState<PageStatus>("loading");
  const [session, setSession] = useState<CheckoutSession | null>(null);

  useEffect(() => {
    if (!sessionId) {
      setPageStatus("error");
      return;
    }

    const verifyCheckoutSession = async () => {
      try {
        const response = await fetch(
          `/api/checkout/session?session_id=${encodeURIComponent(sessionId)}`,
          {
            cache: "no-store",
          }
        );

        if (!response.ok) {
          throw new Error("注文情報を確認できませんでした。");
        }

        const data: CheckoutSession = await response.json();

        console.log(data);

        if (
          data.status !== "complete" ||
          data.paymentStatus !== "paid"
        ) {
          throw new Error("お支払いが完了していません。");
        }

        setSession(data);
        clearCart();
        setPageStatus("success");
      } catch (error) {
            console.error("決済確認エラー:", error);

            if (error instanceof Error) {
              alert(error.message);
            }

            setPageStatus("error");
          }
    };

    verifyCheckoutSession();

    // clearCartはContext側で再生成されるため依存配列から除外
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId]);

  if (pageStatus === "loading") {
    return (
      <PageLayout>
        <main className="flex min-h-[60vh] items-center justify-center bg-[#FBF9F5] px-6">
          <div className="text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-[#D9D0C1] border-t-[#243556]" />

            <p className="mt-6 text-[#4B5563]">
              ご注文内容を確認しています。
            </p>
          </div>
        </main>
      </PageLayout>
    );
  }

  if (pageStatus === "error") {
    return (
      <PageLayout>
        <main className="bg-[#FBF9F5] px-6 py-20 md:px-8 md:py-28">
          <section className="mx-auto max-w-3xl text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#D9D0C1] bg-white text-3xl text-[#243556]">
              !
            </div>

            <p className="mt-8 text-sm font-bold tracking-[0.28em] text-[#B58A3B]">
              ORDER CHECK
            </p>

            <h1 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-[#243556] md:text-4xl">
              ご注文を確認できませんでした
            </h1>

            <p className="mt-7 leading-8 text-[#4B5563]">
              決済情報の確認中に問題が発生しました。
              <br />
              カートをご確認のうえ、もう一度お試しください。
            </p>

            <div className="mt-10">
              <Link
                href="/cart"
                className="inline-block rounded-full bg-[#243556] px-9 py-4 font-semibold text-white transition hover:bg-[#1B2944]"
              >
                カートを確認する
              </Link>
            </div>
          </section>
        </main>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <main className="bg-[#FBF9F5] px-6 py-20 md:px-8 md:py-28">
        <section className="mx-auto max-w-3xl text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#D9D0C1] bg-white text-3xl text-[#243556]">
            ✓
          </div>

          <p className="mt-8 text-sm font-bold tracking-[0.28em] text-[#B58A3B]">
            THANK YOU
          </p>

          <h1 className="mt-5 text-4xl font-semibold tracking-[-0.03em] text-[#243556] md:text-5xl">
            ご注文ありがとうございます
          </h1>

          <p className="mt-7 leading-8 text-[#4B5563]">
            ご注文とお支払いを正常に受け付けました。
            <br />
            商品の発送準備が整い次第、順次お届けいたします。
          </p>

          {session?.customerEmail && (
            <p className="mt-4 text-sm text-[#6B7280]">
              ご注文時のメールアドレス：{session.customerEmail}
            </p>
          )}

          <div className="mt-10 rounded-[28px] border border-[#E1D9CC] bg-white p-7 text-left md:p-9">
            <p className="text-sm font-bold tracking-[0.25em] text-[#B58A3B]">
              LINO MESSAGE
            </p>

            <h2 className="mt-4 text-2xl font-semibold text-[#243556]">
              お届けまで、楽しみにお待ちください。
            </h2>

            <p className="mt-5 leading-8 text-[#5B6472]">
              暮らしの時間が少し心地よくなるように、
              一つひとつ丁寧にお届けします。
            </p>
          </div>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/"
              className="rounded-full bg-[#243556] px-9 py-4 font-semibold text-white transition hover:bg-[#1B2944]"
            >
              トップへ戻る
            </Link>

            <Link
              href="/topics"
              className="rounded-full border border-[#CCC3B5] bg-white px-9 py-4 font-semibold text-[#243556] transition hover:bg-[#F3EFE8]"
            >
              TOPICSを見る
            </Link>
          </div>
        </section>
      </main>
    </PageLayout>
  );
}