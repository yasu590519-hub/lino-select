import { Product } from "@/types/product";
import { Topic } from "@/types/topic";

type WordPressProductNode = {
  databaseId: number;
  slug: string;
  title: string;
  productInfo: {
    brand: string | null;
    price: number | string | null;
    category: string[] | null;
    catchCopy: string | null;
    description: string | null;
    story: string | null;
    tags: string | null;
    isFeatured: boolean | null;
    productImage: {
      node: {
        sourceUrl: string;
        altText: string | null;
      };
    } | null;
  } | null;
};

type ProductsResponse = {
  data?: {
    products?: {
      nodes: WordPressProductNode[];
    };
  };
  errors?: Array<{
    message: string;
  }>;
};

type ProductBySlugResponse = {
  data?: {
    product?: WordPressProductNode | null;
  };
  errors?: Array<{
    message: string;
  }>;
};

function normalizePrice(
  value: number | string | null | undefined
): number {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : 0;
  }

  if (typeof value === "string") {
    const normalizedValue = value
      .replace(/[¥￥,\s]/g, "")
      .trim();

    const price = Number(normalizedValue);

    return Number.isFinite(price) ? price : 0;
  }

  return 0;
}

function mapWordPressProduct(node: WordPressProductNode): Product {
  const info = node.productInfo;

  return {
    id: node.databaseId,
    slug: node.slug,
    name: node.title,
    price: normalizePrice(info?.price),
    category: info?.category?.[0] ?? "未分類",
    catch: info?.catchCopy ?? "",
    description: info?.description ?? "",
    story: info?.story ?? "",
    image:
      info?.productImage?.node.sourceUrl ??
      "/products/toothbrush.jpg",
    tags:
      info?.tags
        ?.split(",")
        .map((tag) => tag.trim())
        .filter(Boolean) ?? [],
    isFeatured: info?.isFeatured ?? false,
  };
}

const PRODUCTS_QUERY = `
  query GetProducts {
    products {
      nodes {
        databaseId
        slug
        title
        productInfo {
          brand
          price
          category
          catchCopy
          description
          story
          tags
          isFeatured
          productImage {
            node {
              sourceUrl
              altText
            }
          }
        }
      }
    }
  }
`;

const PRODUCT_BY_SLUG_QUERY = `
  query GetProductBySlug($slug: ID!) {
    product(id: $slug, idType: SLUG) {
      databaseId
      slug
      title
      productInfo {
        brand
        price
        category
        catchCopy
        description
        story
        tags
        isFeatured
        productImage {
          node {
            sourceUrl
            altText
          }
        }
      }
    }
  }
`;

export async function getWordPressProducts(): Promise<Product[]> {
  const endpoint = process.env.WORDPRESS_GRAPHQL_URL;

  if (!endpoint) {
    throw new Error("WORDPRESS_GRAPHQL_URLが設定されていません。");
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: PRODUCTS_QUERY,
    }),
    next: {
      revalidate: 60,
    },
  });

  if (!response.ok) {
    throw new Error(
      `WordPressの商品取得に失敗しました: ${response.status}`
    );
  }

  const json = (await response.json()) as ProductsResponse;

  if (json.errors?.length) {
    throw new Error(
      json.errors.map((error) => error.message).join("\n")
    );
  }

  const nodes = json.data?.products?.nodes ?? [];

  return nodes.map(mapWordPressProduct);
}

export async function getWordPressProductBySlug(
  slug: string
): Promise<Product | undefined> {
  const endpoint = process.env.WORDPRESS_GRAPHQL_URL;

  if (!endpoint) {
    throw new Error("WORDPRESS_GRAPHQL_URLが設定されていません。");
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: PRODUCT_BY_SLUG_QUERY,
      variables: {
        slug,
      },
    }),
    next: {
      revalidate: 60,
    },
  });

  if (!response.ok) {
    throw new Error(
      `WordPressの商品詳細取得に失敗しました: ${response.status}`
    );
  }

  const json = (await response.json()) as ProductBySlugResponse;

  if (json.errors?.length) {
    throw new Error(
      json.errors.map((error) => error.message).join("\n")
    );
  }

  const node = json.data?.product;

  if (!node) {
    return undefined;
  }

  return mapWordPressProduct(node);
}

type WordPressTopicNode = {
  databaseId: number;
  slug: string;
  title: string;
  date: string;
  content: string;
  topicInfo: {
    category: string[] | null;
    description: string | null;
    isFeatured: boolean | null;
    mainImage: {
      node: {
        sourceUrl: string;
        altText: string | null;
      };
    } | null;
  } | null;
};

type TopicsResponse = {
  data?: {
    topics?: {
      nodes: WordPressTopicNode[];
    };
  };
  errors?: Array<{
    message: string;
  }>;
};

const TOPICS_QUERY = `
  query GetTopics {
    topics {
      nodes {
        databaseId
        slug
        title
        date
        content
        topicInfo {
          category
          description
          isFeatured
          mainImage {
            node {
              sourceUrl
              altText
            }
          }
        }
      }
    }
  }
`;

export async function getWordPressTopics(): Promise<Topic[]> {
  const endpoint = process.env.WORDPRESS_GRAPHQL_URL;

  if (!endpoint) {
    throw new Error("WORDPRESS_GRAPHQL_URLが設定されていません。");
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: TOPICS_QUERY,
    }),
    next: {
      revalidate: 60,
    },
  });

  if (!response.ok) {
    throw new Error(
      `WordPressのTOPICS取得に失敗しました: ${response.status}`
    );
  }

  const json = (await response.json()) as TopicsResponse;

  if (json.errors?.length) {
    throw new Error(
      json.errors.map((error) => error.message).join("\n")
    );
  }

  const nodes = json.data?.topics?.nodes ?? [];

  return nodes.map((node) => {
    const info = node.topicInfo;

    return {
      id: node.databaseId,
      slug: node.slug,
      title: node.title,
      date: node.date,
      category: info?.category?.[0] ?? "お知らせ",
      description: info?.description ?? "",
      content: node.content ?? "",
      image:
        info?.mainImage?.node.sourceUrl ??
        "/products/toothbrush.jpg",
      isFeatured: info?.isFeatured ?? false,
    };
  });
}

export async function getWordPressTopicBySlug(
  slug: string
): Promise<Topic | undefined> {
  const topics = await getWordPressTopics();

  return topics.find((topic) => topic.slug === slug);
}