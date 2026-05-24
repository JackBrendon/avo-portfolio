import { urlFor } from "@/sanity/image";
import { isSanityConfigured } from "@/sanity/env";

import type { SanityImageRef } from "./types";

export function sanityImageUrl(
  source: SanityImageRef,
  opts?: { w?: number; h?: number },
): string | null {
  if (!isSanityConfigured || !source || !source.asset) return null;
  try {
    let b = urlFor(source as never);
    if (opts?.w) b = b.width(opts.w);
    if (opts?.h) b = b.height(opts.h);
    return b.auto("format").fit("max").url();
  } catch {
    return null;
  }
}
