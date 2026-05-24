const PROJECT_ID_RE = /^[a-z0-9-]+$/;
const PLACEHOLDER_PROJECT_ID = "placeholder";

function clean(value: string | undefined): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim().replace(/^['"]|['"]$/g, "").trim();
  return trimmed.length === 0 ? undefined : trimmed;
}

const rawProjectId = clean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID);
const rawDataset = clean(process.env.NEXT_PUBLIC_SANITY_DATASET);
const rawApiVersion = clean(process.env.NEXT_PUBLIC_SANITY_API_VERSION);

const projectIdIsValid =
  rawProjectId !== undefined && PROJECT_ID_RE.test(rawProjectId);

export const apiVersion = rawApiVersion ?? "2024-10-01";
export const dataset = rawDataset ?? "production";
export const projectId = projectIdIsValid
  ? (rawProjectId as string)
  : PLACEHOLDER_PROJECT_ID;
export const useCdn = false;

export const isSanityConfigured =
  projectIdIsValid && projectId !== PLACEHOLDER_PROJECT_ID;
