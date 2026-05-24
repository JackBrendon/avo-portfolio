import { createClient, type SanityClient } from "next-sanity";

import { apiVersion, dataset, isSanityConfigured, projectId, useCdn } from "./env";

let _client: SanityClient | null = null;

export function getClient(): SanityClient | null {
  if (!isSanityConfigured) return null;
  if (_client) return _client;
  _client = createClient({ projectId, dataset, apiVersion, useCdn });
  return _client;
}
