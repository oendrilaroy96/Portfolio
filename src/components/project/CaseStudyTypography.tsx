import { createContext, useContext, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

// Start colour of the word reveal. Kept dark enough to pass WCAG AA (4.5:1)
// on the cream background, so text is readable before it animates.
const BODY_COLOR_GREY = '#6b6962';
const BODY_COLOR_DARK = '#2e2c28';

// Marks a reveal element's root node so sibling reveal elements can find each
// other in the DOM without any grouping prop/wrapper at the call site.
const BODY_MARKER = 'data-body-reveal';

// Splits each element into words and sequences all of them — across however
// many elements are passed in — into ONE timeline, scrubbed against ONE
// ScrollTrigger spanning from the first element's top to the last one's
// bottom (or just its own top→bottom when there's only one). Shared by Body,
// RevealText's own local chain, and RevealGroup's explicit one.
const buildRevealChain = (elements: HTMLElement[]) => {
    // Respect the reduced-motion setting: no scroll-driven word animation.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
    const first = elements[0];
    const last = elements[elements.length - 1];
    const splits: SplitText[] = [];
    const ctx = gsap.context(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: first,
                start: 'top 85%',
                ...(last === first ? { end: 'top 45%' } : { endTrigger: last, end: 'bottom 45%' }),
                scrub: true,
            },
        });
        elements.forEach((el) => {
            const split = new SplitText(el, { type: 'words', aria: 'none' });
            splits.push(split);
            tl.fromTo(split.words, { color: BODY_COLOR_GREY }, { color: BODY_COLOR_DARK, stagger: 0.05, ease: 'none' });
        });
    });
    return () => {
        ctx.revert();
        splits.forEach((s) => s.revert());
    };
};

// Collects a flat run of marked siblings starting at `el` (itself included).
// This is the "two paragraphs back-to-back" shape — no wrapper needed.
const collectSiblingChain = (el: HTMLElement) => {
    const chain: HTMLElement[] = [el];
    let next = el.nextElementSibling;
    while (next && next.hasAttribute(BODY_MARKER)) {
        chain.push(next as HTMLElement);
        next = next.nextElementSibling;
    }
    return chain;
};

// Lets a RevealGroup ancestor claim ownership of every marked element inside
// it (see RevealGroup below) — Body/RevealText check this and, if set, skip
// their own local sibling-chain handling entirely so the same element never
// gets split/animated twice.
const RevealGroupContext = createContext(false);

// Shared typography for the case-study pages (Taftampa, Mindlabs, pHCompass —
// Xenon/Spashta borrow only Heading, keeping their own colour/layout). One
// definition per role means a size change here reaches every page at once,
// instead of drifting apart the way three independently hand-rolled copies did.

export const fadeUp = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.4 },
    transition: { duration: 0.6, ease: 'easeOut' as const },
};

export const Eyebrow = ({ children }: { children: React.ReactNode }) => (
    <motion.p {...fadeUp} className="font-grotesk uppercase text-[#6b6962] text-[11px] tracking-[0.15em]">{children}</motion.p>
);

// level 1 = page title, level 2 = section heading (default), level 3 = a
// heading nested inside a card/list item. Fixed per level so every case
// study stays consistent — change a size here and it updates everywhere.
const HEADING_SIZES = {
    1: 'text-4xl xs:text-3xl sm:text-5xl md:text-6xl lg:text-7xl',
    2: 'text-3xl xs:text-2xl md:text-[32px]',
    3: 'text-xl xs:text-lg md:text-2xl',
} as const;

// Colour/alignment stay caller-supplied (via colorClassName/className) rather
// than baked in, so a page with its own accent (e.g. ProjectHero's
// text-primary) can't collide with a colour utility already on the element —
// two classes setting the same CSS property have unpredictable precedence
// since it depends on Tailwind's generated stylesheet order, not source order.
export const Heading = ({
    children,
    level = 2,
    colorClassName = 'text-[#1a1916]',
    fontClassName = 'font-wilkysta',
    className = '',
}: {
    children: React.ReactNode;
    level?: 1 | 2 | 3;
    colorClassName?: string;
    fontClassName?: string;
    className?: string;
}) => {
    const props = {
        ...fadeUp,
        className: `${fontClassName} !leading-tight ${HEADING_SIZES[level]} ${colorClassName} ${className}`,
    };
    if (level === 1) return <motion.h1 {...props}>{children}</motion.h1>;
    if (level === 3) return <motion.h3 {...props}>{children}</motion.h3>;
    return <motion.h2 {...props}>{children}</motion.h2>;
};

// Each word reads grey on entry & darkens in sequence as the paragraph scrolls
// up through the viewport, so the colour change reads as a left-to-right
// reveal rather than the whole block flipping at once. Split by word rather
// than character — same reveal look, a fraction of the DOM nodes/tweens.
//
// When two (or more) <Body> paragraphs sit back-to-back as plain siblings —
// the common "two paragraphs in one section" shape — they should read as one
// continuous reveal: the first paragraph finishes turning dark before the
// second one starts, not both animating at once. Rather than requiring every
// call site to opt into a wrapper, each Body checks its own previous sibling
// on mount: if that sibling is also a Body paragraph, this instance is part
// of an existing chain and does nothing — the *first* paragraph in the chain
// (the "leader") collects the whole run and builds one sequenced timeline.
export const Body = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => {
    const ref = useRef<HTMLParagraphElement>(null);
    const inGroup = useContext(RevealGroupContext);

    useEffect(() => {
        if (inGroup) return; // an ancestor RevealGroup owns this instead
        const el = ref.current;
        if (!el) return;
        if (el.previousElementSibling?.hasAttribute(BODY_MARKER)) return; // not the leader
        return buildRevealChain(collectSiblingChain(el));
    }, [inGroup]);

    return (
        <motion.p ref={ref} {...fadeUp} className={`font-sans text-base leading-relaxed ${className}`} {...{ [BODY_MARKER]: 'true' }}>
            {children}
        </motion.p>
    );
};

// Same grey→dark word reveal as Body, but with no framer-motion fade/rise of
// its own and a caller-chosen tag — for dropping into places that already
// have their own entrance animation and their own markup shape: a card's
// description text, a bullet list item, etc.
export const RevealText = ({
    children,
    as = 'span',
    className = '',
}: {
    children: React.ReactNode;
    as?: 'span' | 'p';
    className?: string;
}) => {
    const ref = useRef<HTMLElement>(null);
    const inGroup = useContext(RevealGroupContext);

    useEffect(() => {
        if (inGroup) return;
        const el = ref.current;
        if (!el) return;
        if (el.previousElementSibling?.hasAttribute(BODY_MARKER)) return;
        return buildRevealChain(collectSiblingChain(el));
    }, [inGroup]);

    const markerProps = { className, [BODY_MARKER]: 'true' } as const;
    return as === 'p'
        ? <p ref={ref as React.Ref<HTMLParagraphElement>} {...markerProps}>{children}</p>
        : <span ref={ref as React.Ref<HTMLSpanElement>} {...markerProps}>{children}</span>;
};

// For reveal text that ISN'T a flat run of siblings — e.g. text nested one
// level inside separate <li> items of a list — wrap the whole group in this
// and every Body/RevealText inside it defers to ONE combined chain built
// here, in DOM order, instead of each one becoming its own independent
// "leader of one". Renders as a plain <div> or <ul> so it can wrap a list
// without introducing an extra nesting level.
export const RevealGroup = ({
    children,
    as = 'div',
    className = '',
}: {
    children: React.ReactNode;
    as?: 'div' | 'ul';
    className?: string;
}) => {
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const container = ref.current;
        if (!container) return;
        const elements = Array.from(container.querySelectorAll<HTMLElement>(`[${BODY_MARKER}]`));
        if (!elements.length) return;
        return buildRevealChain(elements);
    }, []);

    return (
        <RevealGroupContext.Provider value={true}>
            {as === 'ul'
                ? <ul ref={ref as React.Ref<HTMLUListElement>} className={className}>{children}</ul>
                : <div ref={ref as React.Ref<HTMLDivElement>} className={className}>{children}</div>}
        </RevealGroupContext.Provider>
    );
};

// Slim eyebrow header used above every section — "01 · Label".
export const SectionHeader = ({
    number,
    label,
    children,
    center = false,
}: {
    number: string;
    label: string;
    children?: React.ReactNode;
    center?: boolean;
}) => (
    <div className={`flex flex-col gap-4 md:gap-3 ${center ? 'items-center text-center' : ''}`}>
        <Eyebrow>{number} · {label}</Eyebrow>
        {children}
    </div>
);

// Heading for a sub-block nested inside a numbered section. Unnumbered and
// accent-coloured (each page passes its own accent), so it reads as a child
// of the section above rather than a peer of it.
export const SubHeader = ({
    label,
    accentClassName,
    children,
    center = false,
}: {
    label: string;
    accentClassName: string;
    children?: React.ReactNode;
    center?: boolean;
}) => (
    <div className={`flex flex-col gap-4 ${center ? 'items-center text-center' : ''}`}>
        <motion.p {...fadeUp} className={`font-grotesk uppercase text-[11px] tracking-[0.15em] ${accentClassName}`}>
            {label}
        </motion.p>
        {children}
    </div>
);
