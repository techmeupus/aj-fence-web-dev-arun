import type { Metadata } from 'next';
import FenceRepairCostContent from './FenceRepairCostContent';
import { faqs } from './faqs';

const title = "Fence Repair Cost in Florida: What Affects the Price";
const description = "Discover fence repair costs in Florida, including vinyl, wood, aluminum and chain-link repairs, storm damage, labor costs and money-saving tips.";
const url = "https://ajfencemfg.com/blog/fence-repair-cost-florida/";
const image = "https://ajfencemfg.com/blog-post/fencing%20installation.webp";

export const metadata: Metadata = {
    title,
    description,
    alternates: {
        canonical: url,
    },
    openGraph: {
        title,
        description,
        url,
        type: "article",
        publishedTime: "2026-12-29",
        images: [image],
    },
};

const jsonLdSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "BlogPosting",
            "@id": `${url}#article`,
            "headline": title,
            "description": description,
            "url": url,
            "mainEntityOfPage": url,
            "image": image,
            "datePublished": "2026-12-29",
            "dateModified": "2026-12-29",
            "author": {
                "@type": "Organization",
                "name": "AJ Fence Team",
                "url": "https://ajfencemfg.com/about-us/",
            },
            "publisher": {
                "@type": "Organization",
                "name": "AJ Fence Manufacturing",
                "url": "https://ajfencemfg.com/",
            },
            "inLanguage": "en-US",
        },
        {
            "@type": "BreadcrumbList",
            "@id": `${url}#breadcrumb`,
            "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://ajfencemfg.com/" },
                { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://ajfencemfg.com/blog/" },
                { "@type": "ListItem", "position": 3, "name": title, "item": url },
            ],
        },
        {
            "@type": "FAQPage",
            "@id": `${url}#faq`,
            "mainEntity": faqs.map((faq) => ({
                "@type": "Question",
                "name": faq.question,
                "acceptedAnswer": { "@type": "Answer", "text": faq.answer },
            })),
        },
    ],
};

export default function FenceRepairCostPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
            />
            <FenceRepairCostContent />
        </>
    );
}
