import { calculateReadingTime } from '@/utils/calculateReadingTime';

const markdownFiles = import.meta.glob<string>(
    '../content/blog/*.md',
    {
        query: '?raw',
        import: 'default',
        eager: true
    }
);

export interface BlogPost {
    id: number;
    title: string;
    slug: string;
    picture: string;
    pictureAlt: string;
    description: string;
    content: string;
    author: string;
    publishedAt: string;
    readingTime: number;
}

type BlogPostMetadata = Omit<BlogPost, 'content' | 'readingTime'>;

const blogMetadata: BlogPostMetadata[] = [
    {
        id: 1,
        title: "From the Kitchen to the Keyboard: My Journey into Software Engineering",
        slug: "from-kitchen-to-keyboard",
        picture: '/images/blog/CodingLaptop.jpeg',
        pictureAlt: 'Laptop with code on the screen and a cup of coffee next to it on a table',
        description: "From culinary school to six years of military service and now software engineering. Follow my unconventional career journey, rediscovery of passion, and determination to build a future in software development.",
        author: "Jared Gilbert",
        publishedAt: "2026-12-16"
    }
];

export const blogPosts: BlogPost[] = blogMetadata.map((post) => {
    const filePath = `../content/blog/${post.slug}.md`;

    const content = markdownFiles[filePath];

    if (content === undefined) {
        throw new Error(
            `Markdown file not found for blog post: ${post.slug}`
        );
    }

    return {
        ...post,
        content,
        readingTime: calculateReadingTime(content)
    };
});