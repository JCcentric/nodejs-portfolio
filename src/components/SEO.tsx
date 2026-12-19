import { useEffect } from 'react';
import { useLocation, matchPath } from 'react-router-dom';
import { blogMetadata } from '@/data/blogMetadata';
import {
    siteUrl,
    createProfileStructuredData,
    createArticleStructuredData,
    serializeStructuredData
} from '@/data/structuredData';


const homeTitle =
    'Jared Gilbert | Software Developer & IT Professional';

const homeDescription =
    "Explore Jared Gilbert's software engineering projects, military IT experience, technical skills, and development blog. Connect with a passionate developer dedicated to building meaningful software.";

const homeSocialDescription =
    "Explore my software development projects, professional experience, and journey into software engineering.";

const homeImage = `${siteUrl}/images/social-preview.jpg`;

const homeImageAlt =
    "Jared Gilbert's software development portfolio banner";

const SEO = () => {

    const { pathname } = useLocation();

    useEffect(() => {

        const articleMatch = matchPath('/blog/:slug', pathname);

        const post = blogMetadata.find(
            (post) => post.slug === articleMatch?.params.slug
        );

        const isHome = pathname === '/';

        const title = post
            ? `${post.title} | Jared Gilbert`
            : isHome
                ? homeTitle
                : 'Page Not Found | Jared Gilbert';

        const description = post
            ? post.description
            : isHome
                ? homeDescription
                : 'The requested page could not be found.';

        const socialTitle = post?.title ?? title;

        const socialDescription = post
            ? post.description
            : isHome
                ? homeSocialDescription
                : description;

        const image = post
            ? new URL(post.picture, siteUrl).href
            : homeImage;

        const imageAlt = post?.pictureAlt ?? homeImageAlt;

        const url = post
            ? `${siteUrl}/blog/${post.slug}`
            : `${siteUrl}${pathname}`;

        const type = post ? 'article' : 'website';

        // Helper for updating metadata
        const updateMeta = (
            attribute: 'name' | 'property',
            key: string,
            value: string
        ) => {

            let element = document.querySelector<HTMLMetaElement>(
                `meta[${attribute}="${key}"]`
            );

            if (!element) {
                element = document.createElement('meta');
                element.setAttribute(attribute, key);
                document.head.appendChild(element);
            }

            element.content = value;
        };

        // Primary SEO metadata
        document.title = title;

        updateMeta('name', 'description', description);

        // Update canonical URL
        let canonicalLink =
            document.querySelector<HTMLLinkElement>(
                'link[rel="canonical"]'
            );
        
        if (post || isHome) {
        
            if (!canonicalLink) {
                canonicalLink = document.createElement('link');
            
                canonicalLink.rel = 'canonical';
            
                document.head.appendChild(canonicalLink);
            }
        
            canonicalLink.href = url;
        
        } else {
            canonicalLink?.remove();
        }

        // Update structured data
        let structuredDataScript =
            document.querySelector<HTMLScriptElement>(
                'script#page-structured-data'
            );

        const structuredData = post
            ? createArticleStructuredData(post)
            : isHome
                ? createProfileStructuredData()
                : null;

        if (structuredData) {

            if (!structuredDataScript) {

                structuredDataScript =
                    document.createElement('script');

                structuredDataScript.id =
                    'page-structured-data';

                structuredDataScript.type =
                    'application/ld+json';

                document.head.appendChild(
                    structuredDataScript
                );
            }

            structuredDataScript.textContent =
                serializeStructuredData(structuredData);

        } else {
            structuredDataScript?.remove();
        }

        // Open Graph metadata
        updateMeta('property', 'og:title', socialTitle);
        updateMeta('property', 'og:description', socialDescription);
        updateMeta('property', 'og:type', type);
        updateMeta('property', 'og:url', url);
        updateMeta('property', 'og:image', image);
        updateMeta('property', 'og:image:alt', imageAlt);

        // Twitter Card metadata
        updateMeta('name', 'twitter:title', socialTitle);
        updateMeta('name', 'twitter:description', socialDescription);
        updateMeta('name', 'twitter:image', image);
        updateMeta('name', 'twitter:image:alt', imageAlt);

    }, [pathname]);

    return null;
};

export default SEO;