import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
    ArrowRight,
    Calendar,
    CheckCircle2,
    ChevronLeft,
    Clock,
    Compass,
    Mail,
    MapPin,
    Phone,
    Plus,
    ShieldCheck,
    User,
} from 'lucide-react';

/** Inline link. Internal paths use client navigation; web links open in a new tab. */
export const TextLink = ({ href, children }: { href: string; children: ReactNode }) => {
    const className =
        'text-[#4c0c0c] font-semibold underline decoration-[#e4c58a] decoration-2 underline-offset-2 hover:text-[#8a6a2c] transition-colors';
    if (href.startsWith('/')) {
        return <Link href={href} className={className}>{children}</Link>;
    }
    if (href.startsWith('http')) {
        return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
    }
    return <a href={href} className={className}>{children}</a>;
};

export const Section = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
    <section id={id} className="scroll-mt-32 space-y-5">
        <h2 className="border-l-4 border-[#4c0c0c] pl-4 text-2xl sm:text-3xl font-bold text-[#4c0c0c] font-poppins leading-tight">
            {title}
        </h2>
        {children}
    </section>
);

export const SubHeading = ({ children }: { children: ReactNode }) => (
    <h3 className="pt-3 text-xl sm:text-2xl font-bold text-[#4c0c0c] font-poppins leading-snug">{children}</h3>
);

export const BulletList = ({ items }: { items: ReactNode[] }) => (
    <ul className="space-y-3">
        {items.map((item, index) => (
            <li key={index} className="flex items-start gap-3">
                <CheckCircle2 size={20} className="text-[#b08d4a] shrink-0 mt-1" aria-hidden="true" />
                <span>{item}</span>
            </li>
        ))}
    </ul>
);

export const NumberedList = ({ items }: { items: ReactNode[] }) => (
    <ol className="space-y-3">
        {items.map((item, index) => (
            <li key={index} className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#4c0c0c] text-sm font-bold text-[#e4c58a]">
                    {index + 1}
                </span>
                <span>{item}</span>
            </li>
        ))}
    </ol>
);

export const DataTable = ({ label, head, rows }: { label: string; head: string[]; rows: string[][] }) => (
    <div
        className="overflow-x-auto rounded-2xl border border-gray-200 shadow-md"
        role="region"
        aria-label={label}
        tabIndex={0}
    >
        <table className="w-full min-w-[560px] border-collapse text-left text-sm sm:text-base">
            <thead>
                <tr className="bg-[#4c0c0c] text-[#e4c58a]">
                    {head.map((cell) => (
                        <th key={cell} scope="col" className="px-4 py-4 font-semibold font-poppins sm:px-5">
                            {cell}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
                {rows.map(([first, ...rest]) => (
                    <tr key={first} className="even:bg-gray-50">
                        <th scope="row" className="px-4 py-4 align-top font-bold text-gray-900 sm:px-5">
                            {first}
                        </th>
                        {rest.map((cell, index) => (
                            <td key={index} className="px-4 py-4 align-top text-gray-700 sm:px-5">
                                {cell}
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

export const FaqList = ({ faqs }: { faqs: { question: string; answer: string }[] }) => (
    <div className="divide-y divide-[#e4c58a]/40 rounded-3xl border border-gray-200 bg-gray-50 px-6 sm:px-8">
        {faqs.map((faq) => (
            <details key={faq.question} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
                    <h3 className="text-lg font-bold text-[#4c0c0c] font-poppins">{faq.question}</h3>
                    <Plus
                        size={20}
                        className="shrink-0 text-[#b08d4a] transition-transform duration-200 group-open:rotate-45"
                        aria-hidden="true"
                    />
                </summary>
                <p className="pb-6 text-base sm:text-lg">{faq.answer}</p>
            </details>
        ))}
    </div>
);

export const EstimateCta = ({ title, buttonLabel, children }: { title: string; buttonLabel: string; children: ReactNode }) => (
    <section className="space-y-6 rounded-3xl bg-gradient-to-r from-[#4c0c0c] to-[#300707] p-8 text-white shadow-2xl sm:p-10">
        <h2 className="text-2xl sm:text-4xl font-bold font-poppins leading-tight">{title}</h2>
        <div className="space-y-6 text-white/85">{children}</div>
        <div className="space-y-3 border-t border-white/15 pt-6 text-base">
            <p className="font-bold text-[#e4c58a]">AJ Fence Manufacturing — The Fence Experts</p>
            <p className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 shrink-0 text-[#e4c58a]" aria-hidden="true" />
                3929 Old Tampa Hwy., Lakeland, FL 33811
            </p>
            <p className="flex items-start gap-3">
                <Phone size={18} className="mt-1 shrink-0 text-[#e4c58a]" aria-hidden="true" />
                <span>Polk County: <a href="tel:+18638163117" className="underline hover:text-[#e4c58a]">(863) 816-3117</a></span>
            </p>
            <p className="flex items-start gap-3">
                <Phone size={18} className="mt-1 shrink-0 text-[#e4c58a]" aria-hidden="true" />
                <span>Hillsborough County: <a href="tel:+18132394122" className="underline hover:text-[#e4c58a]">(813) 239-4122</a></span>
            </p>
            <p className="flex items-start gap-3">
                <Mail size={18} className="mt-1 shrink-0 text-[#e4c58a]" aria-hidden="true" />
                <span>Email: <a href="mailto:ajfencemfg@gmail.com" className="underline hover:text-[#e4c58a]">ajfencemfg@gmail.com</a></span>
            </p>
        </div>
        <Link
            href="/contact-us/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#e4c58a] px-8 py-4 text-base font-bold text-[#4c0c0c] transition-colors hover:bg-white"
        >
            {buttonLabel} <ArrowRight size={18} aria-hidden="true" />
        </Link>
    </section>
);

type ArticleLayoutProps = {
    category: string;
    readTime: string;
    titleHighlight: string;
    titleRest: string;
    date: { iso: string; label: string };
    note: string;
    image: { src: string; alt: string };
    tableOfContents: { id: string; label: string }[];
    relatedPosts: { label: string; title: string; href: string }[];
    children: ReactNode;
};

export const ArticleLayout = ({
    category,
    readTime,
    titleHighlight,
    titleRest,
    date,
    note,
    image,
    tableOfContents,
    relatedPosts,
    children,
}: ArticleLayoutProps) => (
    <main className="bg-white min-h-screen">
        {/* Hero Section */}
        <section className="relative pt-32 pb-24 bg-[#4c0c0c] overflow-hidden text-white">
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <Image src="/herosection/2.avif" alt="" fill className="object-cover" />
            </div>
            <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <Link
                    href="/blog/"
                    className="inline-flex items-center gap-2 text-[#e4c58a] hover:text-white transition-colors mb-6 font-medium text-sm md:text-base"
                >
                    <ChevronLeft size={18} /> Back to All Articles
                </Link>
                <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
                    <span className="bg-[#e4c58a] text-[#4c0c0c] px-4 py-1 rounded-full text-xs md:text-sm font-bold uppercase tracking-wider">
                        {category}
                    </span>
                    <span className="bg-white/10 text-white/90 px-3.5 py-1 rounded-full text-xs md:text-sm font-medium flex items-center gap-1.5">
                        <Clock size={14} className="text-[#e4c58a]" /> {readTime}
                    </span>
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-poppins mb-6 leading-tight max-w-4xl mx-auto">
                    <span className="text-[#e4c58a]">{titleHighlight}</span> {titleRest}
                </h1>
                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-white/80 text-sm md:text-base">
                    <span className="flex items-center gap-2">
                        <User size={16} className="text-[#e4c58a]" /> By the AJ Fence Team
                    </span>
                    <span className="flex items-center gap-2">
                        <Calendar size={16} className="text-[#e4c58a]" />
                        <time dateTime={date.iso}>{date.label}</time>
                    </span>
                </div>
                <p className="mt-3 text-sm text-white/70">{note}</p>
            </div>
        </section>

        {/* Featured Image */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
            <div className="relative aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-gray-100">
                <Image src={image.src} alt={image.alt} fill className="object-cover" priority />
            </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <article className="min-w-0 lg:col-span-8 space-y-14 text-gray-700 text-base sm:text-lg leading-relaxed">
                    {children}
                </article>

                {/* Sidebar */}
                <aside className="lg:col-span-4">
                    <div className="space-y-6 rounded-3xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
                        <nav aria-label="Table of contents">
                            <p className="mb-4 flex items-center gap-2 border-b border-gray-200 pb-4 text-xl font-bold text-[#4c0c0c] font-poppins">
                                <Compass size={20} className="text-[#b08d4a]" aria-hidden="true" /> In This Guide
                            </p>
                            <ul className="space-y-2.5 text-sm font-medium text-gray-700">
                                {tableOfContents.map((item) => (
                                    <li key={item.id}>
                                        <a href={`#${item.id}`} className="transition-colors hover:text-[#4c0c0c] hover:underline">
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        <div className="space-y-4 rounded-2xl bg-[#4c0c0c] p-6 text-center text-white">
                            <ShieldCheck size={36} className="mx-auto text-[#e4c58a]" aria-hidden="true" />
                            <p className="text-lg font-bold font-poppins">Serving Central Florida Since 2004</p>
                            <Link
                                href="/contact-us/"
                                className="block rounded-xl bg-[#e4c58a] px-4 py-2.5 text-sm font-bold text-[#4c0c0c] transition-colors hover:bg-white"
                            >
                                Get Free Estimate
                            </Link>
                        </div>

                        <div className="border-t border-gray-200 pt-4">
                            <p className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-900">Related Reading</p>
                            <div className="space-y-4">
                                {relatedPosts.map((post) => (
                                    <Link key={post.href} href={post.href} className="group block text-sm">
                                        <span className="mb-1 block text-xs text-gray-500">{post.label}</span>
                                        <span className="font-semibold text-gray-800 transition-colors group-hover:text-[#4c0c0c]">
                                            {post.title}
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    </main>
);
