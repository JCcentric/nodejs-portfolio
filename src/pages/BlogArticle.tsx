import React from 'react';
import { User, Calendar, Clock, ArrowLeft } from 'lucide-react';
import { useParams, Link } from 'react-router-dom';
import { blogPosts } from '@/data/blogPosts';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import NotFound from './NotFound';

const BlogArticle: React.FC = () => {
    const { slug } = useParams();
    const post = blogPosts.find((post) => post.slug === slug);
    if (!post) {
        return <NotFound />;
    }

    const formattedDate = new Date(post.publishedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC'
    });

  return (
    <main className='min-h-screen py-20 px-4'>
        
        <article className='max-w-4xl mx-auto'>
            
            {/* Back to Blog Posts */}
            <Link
                to='/#blog'
                className='inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors group mb-8'
            >
                <ArrowLeft className='w-4 h-4 group-hover:-translate-x-1 transition-transform' />
                <span>Back to Blog Posts</span>
            </Link>

            {/* Article header section*/}
            <header className='mb-8'>
                {/* Header title */}
                <h1 className='text-4xl font-bold mb-4'>{post.title}</h1>

                {/* Article metadata */}
                <div className='flex flex-wrap items-center gap-4 text-sm text-white/60 mb-6'>
                    <div className='flex items-center gap-2'>
                        <User className='w-4 h-4' />
                        <span>{post.author}</span>
                    </div>
                    <div className='flex items-center gap-2'>
                        <Calendar className='w-4 h-4' />
                        <time dateTime={post.publishedAt}>
                            {formattedDate}
                        </time>
                    </div>
                    <div className='flex items-center gap-2'>
                        <Clock className='w-4 h-4' />
                        <span>{post.readingTime} min read</span>
                    </div> 
                </div>
            </header>

            {/* Article image */}
            <div className='w-full aspect-video overflow-hidden rounded-xl mb-8 bg-white/10 border border-white/25'>
                <img 
                    src={post.picture} 
                    alt={post.pictureAlt} 
                    className='w-full h-full object-contain object-center rounded-xl'
                />
            </div>

            {/* Article content */}
            <div className='
                prose
                prose-zinc
                prose-invert
                prose-lg
                max-w-none
                prose-headings:text-white
                prose-p:text-white/80
                prose-a:text-blue-400
                prose-img:rounded-xl
                prose-pre:rounded-xl
                prose-pre:border
                prose-pre:border-white/20
                prose-pre:bg-dark-100
                prose-pre:overflow-x-auto
                prose-blockquote:text-zinc-400
                prose-blockquote:italic
                prose-blockquote:font-normal
                prose-blockquote:border-white/20
                [&_blockquote_p]:!text-zinc-400'
            >
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {post.content}
                </ReactMarkdown>
            </div>
        

        </article>
    </main>
  );
};

export default BlogArticle;