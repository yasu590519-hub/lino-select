import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { getWordPressProductBySlug } from "@/lib/wordpress";

type CheckoutItem = {
  slug: string;
  quantity: number;
};

type CheckoutRequestBody = {
  items?: CheckoutItem[];
};

const MAX_ITEM_QUANTITY = 10;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CheckoutRequestBody;
    const items = body.items;

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        {
          error: "カートに商品がありません。",
        },
        {
          status: 400,
        }
      );
    }

    const validatedItems = items
      .filter(
        (item): item is CheckoutItem =>
          typeof item.slug === "string" &&
          item.slug.length > 0 &&
          Number.isInteger(item.quantity) &&
          item.quantity > 0
      )
      .map((item) => ({
        slug: item.slug,
        quantity: Math.min(item.quantity, MAX_ITEM_QUANTITY),
      }));

    if (validatedItems.length !== items.length) {
      return NextResponse.json(
        {
          error: "カートの商品情報が正しくありません。",
        },
        {
          status: 400,
        }
      );
    }

    const products = await Promise.all(
      validatedItems.map(async (item) => {
        const product = await getWordPressProductBySlug(item.slug);

        if (!product) {
          throw new Error(
            `商品が見つかりません: ${item.slug}`
          );
        }

        if (!Number.isFinite(product.price) || product.price <= 0) {
          throw new Error(
            `商品の価格が正しくありません: ${item.slug}`
          );
        }

        return {
          product,
          quantity: item.quantity,
        };
      })
    );

    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL ??
      new URL(request.url).origin;

    const session = await stripe.checkout.sessions.create({
      mode: "payment",

      line_items: products.map(({ product, quantity }) => ({
        quantity,
        price_data: {
          currency: "jpy",
          unit_amount: Math.round(product.price),
          product_data: {
            name: product.name,
            description: product.catch || undefined,
            metadata: {
              product_id: String(product.id),
              product_slug: product.slug,
            },
          },
        },
      })),

      shipping_address_collection: {
        allowed_countries: ["JP"],
      },

      phone_number_collection: {
        enabled: true,
      },

      success_url: `${siteUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/cart`,

      metadata: {
        source: "lino-select",
      },
    });

    if (!session.url) {
      throw new Error(
        "Stripe CheckoutのURLを取得できませんでした。"
      );
    }

    return NextResponse.json({
      url: session.url,
    });
  } catch (error) {
    console.error("Stripe Checkout作成エラー:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "購入手続きの開始に失敗しました。",
      },
      {
        status: 500,
      }
    );
  }
}