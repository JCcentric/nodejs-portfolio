import type { Plugin } from 'vite';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { blogMetadata } from '../src/data/blogMetadata';
import {
    siteUrl,
    createProfileStructuredData,
    createArticleStructuredData,
    serializeStructuredData
} from '../src/data/structuredData';

const escapeHtml = (value: string): string => {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
};

const replaceMeta = (
    html: string,
    attribute: 'name' | 'property',
    key: string,
    value: string
): string => {

    const pattern = new RegExp(
        `<meta\\s+${attribute}="${key}"\\s+content="[^"]*"\\s*/?>`,
        'i'
    );

    if (!pattern.test(html)) {
        throw new Error(`SEO metadata tag not found: ${key}`);
    }

    const replacement =
        `<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`;

    return html.replace(pattern, () => replacement);
};

const insertStructuredData = (
    html: string,
    data: object
): string => {

    const json = serializeStructuredData(data);

    const script = `
<script type="application/ld+json" id="page-structured-data">
${json}
</script>
`;

    const headPattern = /<\/head>/i;

    if (!headPattern.test(html)) {
        throw new Error('HTML head element not found.');
    }

    return html.replace(
        headPattern,
        (closingTag) => `${script}${closingTag}`
    );
};

export const articleSeo = (): Plugin => ({

    name: 'article-seo',

    apply: 'build',

    async writeBundle(outputOptions) {

        if (!outputOptions.dir) {
            throw new Error('Build output directory not found.');
        }

        const outputDir = path.resolve(outputOptions.dir);

        const template = await readFile(
            path.join(outputDir, 'index.html'),
            'utf-8'
        );

        const blogDir = path.join(outputDir, 'blog');

        await mkdir(blogDir, { recursive: true });

        const usedSlugs = new Set<string>();

        for (const post of blogMetadata) {

            if (
                !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.slug) ||
                usedSlugs.has(post.slug)
            ) {
                throw new Error(`Invalid or duplicate slug: ${post.slug}`);
            }

            usedSlugs.add(post.slug);

            const articleUrl = `${siteUrl}/blog/${post.slug}`;

            const imageUrl = new URL(
                post.picture,
                siteUrl
            ).href;

            const pageTitle = `${post.title} | Jared Gilbert`;

            let html = template.replace(
                /<title>[\s\S]*?<\/title>/i,
                () => `<title>${escapeHtml(pageTitle)}</title>`
            );

            // Article canonical URL
            const canonicalPattern =
                /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i;

            if (!canonicalPattern.test(html)) {
                throw new Error('Canonical URL tag not found.');
            }

            html = html.replace(
                canonicalPattern,
                () => `<link rel="canonical" href="${escapeHtml(articleUrl)}" />`
            );

            // Primary SEO metadata
            html = replaceMeta(html, 'name',
                'description', post.description);

            // Open Graph metadata
            html = replaceMeta(html, 'property',
                'og:title', post.title);

            html = replaceMeta(html, 'property',
                'og:description', post.description);

            html = replaceMeta(html, 'property',
                'og:type', 'article');

            html = replaceMeta(html, 'property',
                'og:url', articleUrl);

            html = replaceMeta(html, 'property',
                'og:image', imageUrl);

            html = replaceMeta(html, 'property',
                'og:image:alt', post.pictureAlt);

            // Twitter Card metadata
            html = replaceMeta(html, 'name',
                'twitter:title', post.title);

            html = replaceMeta(html, 'name',
                'twitter:description', post.description);

            html = replaceMeta(html, 'name',
                'twitter:image', imageUrl);

            html = replaceMeta(html, 'name',
                'twitter:image:alt', post.pictureAlt);

            // Generate article structured data
            html = insertStructuredData(
                html,
                createArticleStructuredData(post)
            );

            // Generate the article HTML file
            await writeFile(
                path.join(blogDir, `${post.slug}.html`),
                html,
                'utf-8'
            );

            console.log(`[SEO] Generated: /blog/${post.slug}`);
        }

        // Generate website URL list
        const urls = [
            `${siteUrl}/`,
        
            ...blogMetadata.map(
                (post) => `${siteUrl}/blog/${post.slug}`
            )
        ];

        // Generate homepage structured data
        const homepageHtml = insertStructuredData(
            template,
            createProfileStructuredData()
        );

        await writeFile(
            path.join(outputDir, 'index.html'),
            homepageHtml,
            'utf-8'
        );

        console.log('[SEO] Generated homepage structured data');

        // Generate sitemap.xml
        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
        <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
        ${urls.map((url) => `    <url>
                <loc>${escapeHtml(url)}</loc>
            </url>`).join('\n')}
        </urlset>
        `;
        
        await writeFile(
            path.join(outputDir, 'sitemap.xml'),
            sitemap,
            'utf-8'
        );

        console.log('[SEO] Generated: /sitemap.xml');

        // Generate robots.txt
        const robots = [
            'User-agent: *',
            'Allow: /',
            '',
            `Sitemap: ${siteUrl}/sitemap.xml`,
            ''
        ].join('\n');

        await writeFile(
            path.join(outputDir, 'robots.txt'),
            robots,
            'utf-8'
        );

        console.log('[SEO] Generated: /robots.txt');
    }
});

