import { getClient } from "../client";

type FetchOptions = {
  query: string;
  params?: Record<string, unknown>;
  tags?: string[];
  revalidate?: number | false;
};

export async function sanityFetch<T>({
  query,
  params = {},
  tags,
  revalidate = 60,
}: FetchOptions): Promise<T | null> {
  const client = getClient();
  if (!client) {
    return null;
  }

  try {
    return await client.fetch<T>(query, params, {
      next: {
        revalidate: tags && tags.length ? false : revalidate,
        tags,
      },
    });
  } catch (error) {
    console.error("[sanity] fetch failed", error);
    return null;
  }
}
