import covers from "./blogCovers.json";
import { webpUrl } from "@/lib/imageUrl";

/**
 * Cover picture for a journal post. A picture set on the post itself always wins; posts without one
 * get the matching picture from blogCovers.json, so no post is ever shown without an image.
 */
export const coverFor = (slug: string | undefined, own?: string | null): string | null =>
  webpUrl(own) || (slug ? webpUrl((covers as Record<string, string>)[slug]) : null) || null;
