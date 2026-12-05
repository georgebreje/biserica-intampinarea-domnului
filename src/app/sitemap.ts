import { released, domain, routes } from "../config/parish";
export default function sitemap() {
  return released ? routes.map((path) => ({ url: domain + path })) : [];
}
