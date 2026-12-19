import type { BlogPostMetadata } from './blogMetadata';

export const siteUrl =
    'https://jgilbertportfolio.vercel.app';

// Personal identity
const person = {
    '@type': 'Person',
    '@id': `${siteUrl}/#person`,
    name: 'Jared Gilbert',
    url: `${siteUrl}/`,
    description: 'Software Engineering graduate and IT professional.',
    sameAs: [
        'https://www.linkedin.com/in/jaredegilbert/',
        'https://github.com/JCcentric'
    ]
};

// Homepage structured data
export const createProfileStructuredData = () => ({
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${siteUrl}/#profile`,
    url: `${siteUrl}/`,
    name: 'Jared Gilbert | Software Developer & IT Professional',
    mainEntity: person
});

// Article structured data
export const createArticleStructuredData = (
    post: BlogPostMetadata
) => {

    const articleUrl =
        `${siteUrl}/blog/${post.slug}`;

    return {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        '@id': `${articleUrl}#article`,
        url: articleUrl,
        headline: post.title,
        description: post.description,
        image: new URL(post.picture, siteUrl).href,
        datePublished: post.publishedAt,

        author: post.author === person.name
            ? person
            : {
                '@type': 'Person',
                name: post.author
            },

        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': articleUrl
        },

        inLanguage: 'en-US'
    };
};

// Safely convert structured data into JSON-LD
export const serializeStructuredData = (
    data: object
): string => {
    return JSON.stringify(data, null, 2)
        .replace(/</g, '\\u003c');
};