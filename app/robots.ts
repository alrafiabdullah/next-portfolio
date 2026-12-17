import { origin } from "./lib/journal";
export default function robots() {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: origin + "/sitemap.xml" };
}

export const dynamic = "force-static";
