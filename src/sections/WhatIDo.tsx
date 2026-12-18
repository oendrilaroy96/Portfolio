import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const SKY = '#4D6BB5';
const CORAL = '#D66B4E';
// Matches the mobile carousel's gap-4 (1rem) — kept in sync so scroll-snap
// math lands on each card's start position, not somewhere mid-gap.
const CARD_GAP = 16;

// Simple hand-drawn-style line icons in the theme's coral
const PenIcon = () => (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke={CORAL} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 32c-1 0-1.5-0.6-1.2-1.7L9 22l9-9 7 7-9 9-7.8 2.9c-0.4 0.1-0.7 0.1-1.2 0.1Z" />
        <path d="M18 13l4-4a2.8 2.8 0 0 1 4 0l3 3a2.8 2.8 0 0 1 0 4l-4 4" />
        <path d="M9 22l7 7" />
    </svg>
);

const BrowserIcon = () => (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke={CORAL} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="9" width="28" height="22" rx="3" />
        <path d="M6 16h28" />
        <circle cx="10.5" cy="12.5" r="0.9" fill={CORAL} stroke="none" />
        <circle cx="13.5" cy="12.5" r="0.9" fill={CORAL} stroke="none" />
        <path d="M17 24l-2.5-2.5L17 19M23 19l2.5 2.5L23 24" />
    </svg>
);

const LayersIcon = () => (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke={CORAL} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 7l13 6.5-13 6.5-13-6.5L20 7Z" />
        <path d="M7 20l13 6.5L33 20" />
        <path d="M7 26.5l13 6.5 13-6.5" />
    </svg>
);

type Pose = { x: number; y: number; rotate: number };

const cards: {
    title: string;
    icon: React.ReactNode;
    items: string[];
    z: number;
    stacked: Pose;
    spread: Pose;
}[] = [
        {
            title: 'UX & Product Design',
            icon: <PenIcon />,
            items: ['Research and interviews', 'User flows and wireframes', 'High-fidelity prototypes', 'Handoff-ready designs'],
            z: 20,
            stacked: { x: -10, y: 8, rotate: -3 },
            spread: { x: -350, y: 0, rotate: -2 },
        },
        {
            title: 'Web Design & Build',
            icon: <BrowserIcon />,
            items: ['Shopify e-commerce', 'Brand and portfolio sites', 'Landing pages', 'Designed and built together'],
            z: 10, // middle card sits behind the two outer ones
            stacked: { x: 2, y: 0, rotate: 2 },
            spread: { x: 0, y: 60, rotate: 3 },
        },
        {
            title: 'Brand Systems & Print',
            icon: <LayersIcon />,
            items: ['Brand identity and guidelines', 'Design systems — colour, type, components', 'Pitch decks and datasheets', 'Standees, packaging, printed collateral'],
            z: 20,
            stacked: { x: 10, y: -6, rotate: 1 },
            spread: { x: 350, y: 24, rotate: -1 },
        },
    ];

const Sparkle = () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke={CORAL} strokeWidth="1.4" strokeLinejoin="round" className="mt-0.5 shrink-0">
        <path d="M9 2c0.4 2.9 2.1 4.6 5 5-2.9 0.4-4.6 2.1-5 5-0.4-2.9-2.1-4.6-5-5 2.9-0.4 4.6-2.1 5-5Z" />
    </svg>
);

const WhatIDo = () => {
    const ref = useRef<HTMLElement | null>(null);
    const [visible, setVisible] = useState(false);
    const [spread, setSpread] = useState(false);
    const [activeCard, setActiveCard] = useState(0);
    const scrollRef = useRef<HTMLDivElement | null>(null);

    const handleCarouselScroll = () => {
        const el = scrollRef.current;
        if (!el) return;
        setActiveCard(Math.round(el.scrollLeft / (el.clientWidth + CARD_GAP)));
    };

    const scrollToCard = (i: number) => {
        const el = scrollRef.current;
        if (!el) return;
        el.scrollTo({ left: i * (el.clientWidth + CARD_GAP), behavior: 'smooth' });
    };

    // Fade the pile in when the section enters, then spread the cards once the
    // section is scrolled ~50% through (its vertical centre passes the viewport
    // centre). Driven off scroll position so it works without IntersectionObserver.
    useEffect(() => {
        const check = () => {
            const el = ref.current;
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const vh = window.innerHeight || document.documentElement.clientHeight;
            if (rect.top < vh * 0.1 && rect.bottom > 0) setVisible(true);
            if (rect.top + rect.height / 2 <= vh / 2) {
                setSpread(true);
                window.removeEventListener('scroll', check);
            }
        };
        check();
        window.addEventListener('scroll', check, { passive: true });
        return () => window.removeEventListener('scroll', check);
    }, []);

    return (
        <section ref={ref} id="what-i-do" className="w-full max-w-[1152px] mx-auto px-6 xs:px-4 md:px-16 py-16 md:pt-12 md:pb-20 overflow-hidden">
            <h2 className="text-center font-wilkysta text-4xl xs:text-3xl md:text-[40px] text-spring-sky mb-12">
                What I Do
            </h2>

            <motion.div
                animate={{ opacity: visible ? 1 : 0 }}
                transition={{ duration: 0.5 }}
            >
                {/* Desktop/tablet: the pile-to-spread paper-card animation, unchanged. */}
                <div className="wid-stage hidden md:block">
                    {cards.map((card, i) => {
                        const target = spread ? card.spread : card.stacked;
                        return (
                            <div
                                key={card.title}
                                className="md:w-80 md:absolute md:left-1/2 md:top-0 md:-translate-x-1/2"
                                style={{ zIndex: card.z }}
                            >
                                <motion.div
                                    initial={false}
                                    animate={target}
                                    transition={{ type: 'spring', stiffness: 120, damping: 18, delay: spread ? i * 0.08 : 0 }}
                                    className="relative"
                                >
                                    {/* Stacked-paper layers behind the card */}
                                    <div className="absolute inset-0 rounded-sm bg-white -rotate-3 translate-x-2 translate-y-2" style={{ border: `1px solid ${SKY}55` }} />
                                    <div className="absolute inset-0 rounded-sm bg-white rotate-2 translate-x-1 -translate-y-1" style={{ border: `1px solid ${SKY}80` }} />

                                    {/* Main card — fixed equal (largest) height via .wid-equal-card */}
                                    <div className="wid-equal-card relative rounded-sm bg-white p-6" style={{ border: `1.5px solid ${SKY}` }}>
                                        {/* Icon straddling the top-right edge, with soft coral halo */}
                                        <div className="absolute -top-4 right-5">
                                            <div className="relative">
                                                <div className="absolute inset-0 rounded-full blur-lg" style={{ background: `${CORAL}33` }} />
                                                <div className="relative">{card.icon}</div>
                                            </div>
                                        </div>

                                        <h3 className="font-grotesk font-bold text-xl pr-10" style={{ color: SKY }}>
                                            {card.title}
                                        </h3>
                                        <div className="mt-3 h-px w-2/3" style={{ background: SKY }} />

                                        <ul className="mt-4 space-y-2.5">
                                            {card.items.map((item) => (
                                                <li key={item} className="flex items-start gap-3">
                                                    <Sparkle />
                                                    <span className="font-grotesk text-base" style={{ color: SKY }}>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </motion.div>
                            </div>
                        );
                    })}
                </div>

                {/* Mobile: one full-width card at a time, swipeable via native scroll-snap,
                    with a dot indicator below that also acts as tap-to-jump navigation. */}
                <div className="md:hidden">
                    <div
                        ref={scrollRef}
                        onScroll={handleCarouselScroll}
                        className="flex items-stretch gap-4 overflow-x-auto snap-x snap-mandatory -mx-6 px-6 [&::-webkit-scrollbar]:hidden py-4"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {cards.map((card) => (
                            <div key={card.title} className="snap-center shrink-0 w-full">
                                {/* Identical face to the desktop card, stacked-paper layers
                                    included: rounded-sm, 1.5px sky border, icon straddling the
                                    top-right edge with a coral halo. */}
                                <div className="relative h-full pt-2 pr-2">
                                    <div className="absolute inset-0 rounded-sm bg-white -rotate-3 translate-x-2 translate-y-2" style={{ border: `1px solid ${SKY}55` }} />
                                    <div className="absolute inset-0 rounded-sm bg-white rotate-2 translate-x-1 -translate-y-1" style={{ border: `1px solid ${SKY}80` }} />

                                    <div className="relative h-full rounded-sm bg-white p-6" style={{ border: `1.5px solid ${SKY}` }}>
                                        <div className="absolute -top-4 right-5">
                                            <div className="relative">
                                                <div className="absolute inset-0 rounded-full blur-lg" style={{ background: `${CORAL}33` }} />
                                                <div className="relative">{card.icon}</div>
                                            </div>
                                        </div>

                                        <h3 className="font-grotesk font-bold text-xl pr-10" style={{ color: SKY }}>
                                            {card.title}
                                        </h3>
                                        <div className="mt-3 h-px w-2/3" style={{ background: SKY }} />

                                        <ul className="mt-4 space-y-2.5">
                                            {card.items.map((item) => (
                                                <li key={item} className="flex items-start gap-3">
                                                    <Sparkle />
                                                    <span className="font-grotesk text-base" style={{ color: SKY }}>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex justify-center gap-2 mt-6">
                        {cards.map((card, i) => (
                            <button
                                key={card.title}
                                type="button"
                                aria-label={`Show ${card.title}`}
                                onClick={() => scrollToCard(i)}
                                className="w-2 h-2 rounded-full transition-colors"
                                style={{ background: i === activeCard ? CORAL : '#e4ded2' }}
                            />
                        ))}
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default WhatIDo;
