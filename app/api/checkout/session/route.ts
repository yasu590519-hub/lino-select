import Stripe from "stripe";
import { NextResponse } from "next/server";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sessionId = searchParams.get("session_id");

  if (!sessionId) {
    return NextResponse.json(
      { error: "session_idがありません。" },
      { status: 400 }
    );
  }

  if (!sessionId.startsWith("cs_")) {
    return NextResponse.json(
      { error: "session_idが正しくありません。" },
      { status: 400 }
    );
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    return NextResponse.json({
      id: session.id,
      status: session.status,
      paymentStatus: session.payment_status,
      customerEmail: session.customer_details?.email ?? null,
      customerName: session.customer_details?.name ?? null,
      amountTotal: session.amount_total,
      currency: session.currency,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Sessionの取得に失敗しました。";

    console.error("Checkout Session取得エラー:", message);

    return NextResponse.json(
      { error: "注文情報を確認できませんでした。" },
      { status: 500 }
    );
  }
}