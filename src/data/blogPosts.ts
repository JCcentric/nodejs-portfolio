import { calculateReadingTime } from '@/utils/calculateReadingTime';
import { blogMetadata } from './blogMetadata';
import type { BlogPostMetadata } from './blogMetadata';

const markdownFiles = import.meta.glob<string>(
    '../content/blog/*.md',
    {
        query: '?raw',
        import: 'default',
        eager: true
    }
);

export interface BlogPost extends BlogPostMetadata {
    content: string;
    readingTime: number;
}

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