'use client';

import { useEffect, useRef, useCallback, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import Image from 'next/image';
import Link from 'next/link';

interface AnimatedSectionsProps {
    title: string;
    images?: string[];
    ctaText?: string;
    ctaLink?: string;
    className?: string;
    showLogo?: boolean;
    logoSrc?: string;
    autoplay?: boolean;
    autoplayDuration?: number;
}

const AnimatedSections: React.FC<AnimatedSectionsProps> = ({
    title,
    images = [],
    ctaText,
    ctaLink,
    className = "",
    showLogo = false,
    logoSrc = "/aj_fence_logo.avif",
    autoplay = true,
    autoplayDuration = 5000
}) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const timelineRef = useRef<gsap.core.Timeline | null>(null);
    const currentIndexRef = useRef<number>(-1);
    const animatingRef = useRef<boolean>(false);
    const slidesRefs = useRef<HTMLDivElement[]>([]);
    const imagesRefs = useRef<HTMLDivElement[]>([]);
    const outerRefs = useRef<HTMLDivElement[]>([]);
    const innerRefs = useRef<HTMLDivElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);

    useEffect(() => {
        let loaded = 0;
        images.forEach((src) => {
            const img = new window.Image();
            img.src = src;
            img.onload = () => {
                loaded++;
                if (loaded === images.length) {
                    setImagesLoaded(true);
                }
            };
            img.onerror = () => {
                loaded++;
                if (loaded === images.length) {
                    setImagesLoaded(true);
                }
            };
        });
    }, [images]);

    const gotoSlide = useCallback((index: number, direction: number) => {
        if (!containerRef.current || animatingRef.current) return;

        const slides = slidesRefs.current as Element[];
        const backgrounds = imagesRefs.current as Element[];
        const outerWrappers = outerRefs.current as Element[];
        const innerWrappers = innerRefs.current as Element[];

        const wrap = gsap.utils.wrap(0, slides.length);
        index = wrap(index);
        animatingRef.current = true;

        const fromTop = direction === -1;
        const dFactor = fromTop ? -1 : 1;

        const tl = gsap.timeline({
            defaults: { duration: 1.25, ease: 'power1.inOut' },
            onComplete: () => {
                animatingRef.current = false;
            }
        });

        timelineRef.current = tl;

        if (currentIndexRef.current >= 0) {
            gsap.set(slides[currentIndexRef.current], { zIndex: 0 });
            tl.to(backgrounds[currentIndexRef.current], { xPercent: -15 * dFactor })
                .set(slides[currentIndexRef.current], { autoAlpha: 0 });
        }

        gsap.set(slides[index], { autoAlpha: 1, zIndex: 1 });

        tl.fromTo(
            [outerWrappers[index], innerWrappers[index]],
            {
                xPercent: (i: number) => (i ? -100 * dFactor : 100 * dFactor)
            },
            { xPercent: 0 },
            0
        )
            .fromTo(
                backgrounds[index],
                { xPercent: 15 * dFactor },
                { xPercent: 0 },
                0
            );

        currentIndexRef.current = index;
    }, []);

    useGSAP(() => {
        if (!containerRef.current || !imagesLoaded) return;

        const outerWrappers = outerRefs.current as Element[];
        const innerWrappers = innerRefs.current as Element[];

        gsap.set(outerWrappers, { xPercent: 100 });
        gsap.set(innerWrappers, { xPercent: -100 });

        gotoSlide(0, 1);

        return () => {
            if (timelineRef.current) {
                timelineRef.current.kill();
                timelineRef.current = null;
            }
        };
    }, { scope: containerRef, dependencies: [images.length, imagesLoaded] });

    // Autoplay effect
    useEffect(() => {
        if (!autoplay || !imagesLoaded) return;

        const interval = setInterval(() => {
            if (!animatingRef.current) {
                gotoSlide(currentIndexRef.current + 1, 1);
            }
        }, autoplayDuration);

        return () => clearInterval(interval);
    }, [autoplay, autoplayDuration, imagesLoaded, gotoSlide]);

    return (
        <div
            ref={containerRef}
            className={`h-[85vh] md:h-[90vh] min-h-[600px] w-full overflow-hidden bg-black text-white uppercase font-sans relative isolate ${className}`}
        >
            {/* Sliding background images */}
            {images.map((src, i) => (
                <div
                    key={src}
                    aria-hidden="true"
                    className="absolute top-0 left-0 h-full w-full invisible"
                    ref={(el) => { if (el) slidesRefs.current[i] = el; }}
                >
                    <div className="outer w-full h-full overflow-hidden" ref={(el) => { if (el) outerRefs.current[i] = el; }}>
                        <div className="inner w-full h-full overflow-hidden" ref={(el) => { if (el) innerRefs.current[i] = el; }}>
                            <div
                                className="bg absolute top-0 h-full w-full bg-cover bg-center"
                                ref={(el) => { if (el) imagesRefs.current[i] = el; }}
                                style={{
                                    backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.8) 100%), url("${src}")`
                                }}
                            />
                        </div>
                    </div>
                </div>
            ))}

            {/* Static content that stays in place above the slides */}
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center">
                {showLogo && (
                    <div className="mb-8">
                        <Image
                            src={logoSrc}
                            alt="AJ Fence Logo"
                            width={200}
                            height={100}
                            className="w-auto h-24 object-contain animate-fade-in"
                        />
                    </div>
                )}
                <h1 className="section-heading text-white text-center font-semibold w-[90vw] max-w-[1200px] text-4xl md:text-6xl normal-case leading-tight mb-8">
                    {title}
                </h1>

                {ctaText && ctaLink && (
                    <Link
                        href={ctaLink}
                        className="bg-[#e4c58a] text-[#4c0c0c] px-8 py-3 rounded-full font-bold text-lg hover:bg-[#d4b57a] transition-all transform hover:scale-105 active:scale-95 shadow-lg"
                    >
                        {ctaText}
                    </Link>
                )}
            </div>
        </div>
    );
};

export default AnimatedSections;
