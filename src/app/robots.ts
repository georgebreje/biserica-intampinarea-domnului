import { released, domain } from "../config/parish";
export default function robots() {
  return {
    rules: released
      ? { userAgent: "*", allow: "/" }
      : { userAgent: "*", disallow: "/" },
    sitemap: released ? domain + "/sitemap.xml" : undefined,
  };
}
