export interface BlogPostMetadata {
    id: number;
    title: string;
    slug: string;
    picture: string;
    pictureAlt: string;
    description: string;
    author: string;
    publishedAt: string;
}

export const blogMetadata: BlogPostMetadata[] = [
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