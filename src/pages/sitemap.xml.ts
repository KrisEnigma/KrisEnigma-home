import type { APIRoute } from "astro";
import { getLocalizedPath, languages } from "../i18n/utils";

export const prerender = true;

const SITE_URL = "https://krisenigma.com";

// Every page exists in both languages; paths end in "/" to match the
// canonical URLs (the build emits dir/index.html).
const pages = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/creator/", changefreq: "monthly", priority: "0.9" },
  { path: "/pro/", changefreq: "monthly", priority: "0.9" },
  { path: "/contact/", changefreq: "yearly", priority: "0.6" },
];

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().slice(0, 10);

  const urls = pages.flatMap(({ path, changefreq, priority }) => {
    const alternates = languages
      .map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}${getLocalizedPath(l, path)}" />`)
      .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${getLocalizedPath("es", path)}" />`)
      .join("\n");
    return languages.map((l) => `  <url>
    <loc>${SITE_URL}${getLocalizedPath(l, path)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
${alternates}
  </url>`);
  });

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;

  return new Response(sitemap, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
