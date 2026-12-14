import type { APIRoute } from "astro";

// Généré depuis `site` (astro.config.mjs) pour ne pas recopier le domaine.
// sitemap-index.xml est produit au build par @astrojs/sitemap.
export const GET: APIRoute = ({ site }) => {
    const sitemapUrl = new URL("sitemap-index.xml", site);
    return new Response(
        `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl.href}\n`,
    );
};
