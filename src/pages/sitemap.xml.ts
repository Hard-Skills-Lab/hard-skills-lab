import type { APIRoute } from "astro";
import { pagePaths } from "../content/pages";
import { siteConfig } from "../content/site-config";

// Sitemap for search engines, built at /sitemap.xml. It lists every page of
// content/pages.ts. The root page (/) only sends visitors to a language, so
// it stays out.
const absolute = (path: string) => new URL(path, siteConfig.siteUrl).href;

export const GET: APIRoute = () => {
  const entries = Object.values(pagePaths).flatMap((paths) => {
    // Each entry also names both language versions (hreflang), the same way
    // the <link rel="alternate"> tags in BaseLayout do.
    const alternates = [
      `    <xhtml:link rel="alternate" hreflang="en" href="${absolute(paths.en)}"/>`,
      `    <xhtml:link rel="alternate" hreflang="fr" href="${absolute(paths.fr)}"/>`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${absolute(paths.en)}"/>`,
    ].join("\n");

    return [paths.en, paths.fr].map((path) => `  <url>\n    <loc>${absolute(path)}</loc>\n${alternates}\n  </url>`);
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
