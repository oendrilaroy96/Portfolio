import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import NextProject from '../../components/NextProject';
import StoryIllustration from '../../components/superatom/StoryIllustration';
import UserFlow from '../../components/superatom/UserFlow';
import { fadeUp } from '../../components/project/CaseStudyTypography';
import usePageMeta from '../../components/usePageMeta';
import heroImage from '../../assets/Projects/Superatom/Hero.webp';
import walkthroughVideo from '../../assets/Projects/Superatom/Walkthrough.mp4';
import walkthroughPoster from '../../assets/Projects/Superatom/Walkthrough-poster.webp';
import logoColor from '../../assets/Projects/Superatom/Logo-color.svg';
import logoDark from '../../assets/Projects/Superatom/Logo-dark.svg';
import logoWhite from '../../assets/Projects/Superatom/Logo-white.svg';

/*
 * A case study with a side menu (overview, problem, scope, design decisions,
 * status) in Superatom's own colours and typeface (Manrope).
 */

/* ---------- brand tokens ---------- */

const NAVY = '#0D1738';
const PURPLE = '#533AFD';
const GRADIENT = 'linear-gradient(90deg, #533AFD 0%, #B455D6 45%, #FF7600 100%)';

/* ---------- data ---------- */

const facts = [
    { label: 'Role', items: ['Brand & Web Designer', 'Frontend Developer'] },
    { label: 'What I did', items: ['Logo', 'Brand guidelines', 'Website UX & UI', 'Website development'] },
    { label: 'Tools', items: ['Figma', 'React', 'TypeScript', 'Tailwind CSS', 'Claude Code'] },
    { label: 'Timeline', items: ['Sep 2026 – Present', 'In progress'] },
];

const swatches = [
    { name: 'Deep Navy', role: 'Secondary', hex: NAVY, text: 'text-white', border: 'border-white/10' },
    { name: 'Vivid Purple', role: 'Primary', hex: PURPLE, text: 'text-white', border: 'border-transparent' },
    { name: 'Orange', role: 'Accent', hex: '#FF7600', text: 'text-[#1a1306]', border: 'border-transparent' },
    { name: 'Page', role: 'Neutral', hex: '#F8FAFD', text: 'text-[#0D1738]', border: 'border-transparent' },
];

// Full tint/shade ramps from the brand guidelines; 500 is the brand colour.
// `light` marks how many of the lightest steps need dark text on top.
const ramps = [
    { name: 'Primary', light: 4, steps: ['#E5E1FF', '#C7BDFF', '#A899FF', '#8A75FF', '#533AFD', '#4630CA', '#382697', '#2A1C6B', '#120183'] },
    { name: 'Secondary', light: 3, steps: ['#DEE4F7', '#B9C4E8', '#8D9EC9', '#5A6D95', '#0D1738', '#0B1330', '#090F28', '#070C20', '#0D1738'] },
    { name: 'Accent', light: 4, steps: ['#FFE9D6', '#FFCEA3', '#FFAF6B', '#FF8E38', '#FF7600', '#CC5E00', '#994700', '#662F00', '#4D2300'] },
];

const neutrals = [
    { name: 'White', hex: '#FFFFFF' },
    { name: 'Page bg', hex: '#F8FAFD' },
    { name: 'Heading', hex: '#061B31' },
    { name: 'Body', hex: '#4A5568' },
    { name: 'Caption', hex: '#5B6472' },
    { name: 'Muted', hex: '#5F7091' },
];

const weights = [
    { w: 'font-extrabold', label: 'ExtraBold' },
    { w: 'font-medium', label: 'Medium' },
    { w: 'font-light', label: 'Light' },
];

const pageOrder = ['Home', 'About', 'How It Works', 'Infrastructure', 'Inventory Intelligence', 'Procurement Intelligence'];

/* ---------- small pieces ---------- */

// Tiny uppercase label with a square marker, the page's one recurring motif.
const Label = ({ children, dark = true }: { children: React.ReactNode; dark?: boolean }) => (
    <p className={`flex items-center gap-2 font-grotesk uppercase text-[10px] tracking-[0.18em] ${dark ? 'text-[#5B6472]' : 'text-[#5B6472]'}`}>
        <span aria-hidden className="w-1.5 h-1.5 bg-superatom-purple shrink-0" />
        {children}
    </p>
);

// The real wordmark, exported from the brand guidelines (v2). Which version to
// use follows the guidelines' own rule: full colour on white/light, the
// dark-background version only on solid navy or black, and all-white wherever
// any part of the background is purple.
const LOGOS = { color: logoColor, dark: logoDark, white: logoWhite } as const;
const Wordmark = ({ className = '', variant = 'dark' }: { className?: string; variant?: keyof typeof LOGOS }) => (
    <img src={LOGOS[variant]} alt="superatom AI" className={`h-auto ${className}`} />
);

// The brand story from the guidelines: one atom, a molecule, a full structure.
// Drawn in the guidelines' "white network on purple" style: small solid dots
// (white and lavender), thin straight semi-transparent lines, and orange on
// one key point only.
type Net = { nodes: [number, number, 'w' | 'l' | 'o'][]; links: [number, number][] };
const NODE_FILL = { w: '#FFFFFF', l: '#C7BDFF', o: '#FF7600' } as const;
const stages: { label: string; title: string; body: string; net: Net }[] = [
    {
        label: 'Atom',
        title: 'One informed decision',
        body: 'A single, data-backed choice made with clarity.',
        net: { nodes: [[60, 50, 'w']], links: [] },
    },
    {
        label: 'Molecule',
        title: 'Connected decisions',
        body: 'Decisions that inform each other across teams and functions.',
        net: {
            nodes: [[46, 24, 'o'], [74, 34, 'w'], [30, 70, 'l'], [80, 78, 'l']],
            links: [[0, 1], [1, 2], [1, 3], [2, 3]],
        },
    },
    {
        label: 'Structure',
        title: 'Enterprise intelligence',
        body: 'Collective decisions that run the supply chain at scale.',
        net: {
            nodes: [[22, 22, 'l'], [56, 14, 'w'], [92, 26, 'l'], [30, 56, 'w'], [62, 48, 'o'], [98, 62, 'l'], [40, 86, 'l'], [80, 88, 'w']],
            links: [[0, 1], [1, 2], [0, 3], [1, 3], [1, 4], [3, 4], [4, 5], [2, 5], [3, 6], [4, 7], [6, 7], [5, 7]],
        },
    },
];

const Network = ({ net, className = '' }: { net: Net; className?: string }) => (
    <svg viewBox="0 0 120 100" className={className} aria-hidden fill="none">
        {net.links.map(([a, b]) => (
            <line key={`${a}-${b}`} x1={net.nodes[a][0]} y1={net.nodes[a][1]} x2={net.nodes[b][0]} y2={net.nodes[b][1]} stroke="white" strokeOpacity="0.45" strokeWidth="1" />
        ))}
        {net.nodes.map(([x, y, c], i) => (
            <circle key={i} cx={x} cy={y} r={net.nodes.length === 1 ? 9 : 4.5} fill={NODE_FILL[c]} />
        ))}
    </svg>
);

// Faint square grid, echoing the grid texture on the Superatom website.
const gridTexture = {
    backgroundImage:
        'linear-gradient(rgba(13,23,56,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(13,23,56,0.05) 1px, transparent 1px)',
    backgroundSize: '64px 64px',
};

// Motion walkthrough of the live site. Plays muted on loop while it's on
// screen and pauses when scrolled away; with reduced motion it waits for the
// visitor to press play. The button gives a way to stop it (WCAG 2.2.2).
const WalkthroughVideo = () => {
    const ref = useRef<HTMLVideoElement>(null);
    const [playing, setPlaying] = useState(false);
    const [userPaused, setUserPaused] = useState(false);

    useEffect(() => {
        const video = ref.current;
        if (!video) return;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced) return;
        const io = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting && !userPaused) video.play().catch(() => {});
            else video.pause();
        }, { threshold: 0.35 });
        io.observe(video);
        return () => io.disconnect();
    }, [userPaused]);

    const toggle = () => {
        const video = ref.current;
        if (!video) return;
        if (video.paused) { setUserPaused(false); video.play().catch(() => {}); }
        else { setUserPaused(true); video.pause(); }
    };

    return (
        <div className="relative rounded-xl overflow-hidden border border-[#0D1738]/10 bg-[#F7F2E9]">
            <video
                ref={ref}
                src={walkthroughVideo}
                poster={walkthroughPoster}
                muted
                loop
                playsInline
                preload="metadata"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                className="w-full h-auto block aspect-video"
                aria-label="Walkthrough of the Superatom AI website: the problems to solve as its designer, what was done about each on the home, about, solution and mobile pages, and a recap"
            />
            <button
                type="button"
                onClick={toggle}
                aria-label={playing ? 'Pause walkthrough video' : 'Play walkthrough video'}
                className="absolute bottom-4 right-4 w-11 h-11 rounded-full bg-black/55 backdrop-blur text-white flex items-center justify-center hover:bg-black/75 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFAF6B]"
            >
                {playing ? (
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
                ) : (
                    <svg viewBox="0 0 24 24" className="w-4 h-4 ml-0.5" fill="currentColor" aria-hidden><path d="M7 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 7 5.5z" /></svg>
                )}
            </button>
        </div>
    );
};

// Side menu entries; each id matches a section below.
const sections = [
    { id: 'overview', label: 'Overview' },
    { id: 'problem', label: 'Problem' },
    { id: 'scope', label: 'Scope' },
    { id: 'user-flow', label: 'User flow' },
    { id: 'identity', label: 'Identity' },
    { id: 'colour-type', label: 'Colour & type' },
    { id: 'website', label: 'Website' },
    { id: 'status', label: 'Where it stands' },
];

const metrics = [
    { value: '3 weeks', label: 'Deadline for the first pages' },
    { value: '4', label: 'Areas I owned: logo, guidelines, UX and UI, code' },
    { value: '4', label: 'Pages in the walkthrough, on desktop and mobile' },
];

const contributions = [
    { title: 'Identity', body: 'Logo and wordmark, built on the idea of atoms forming larger structures.' },
    { title: 'Brand guidelines', body: 'Colour ramps, neutrals, typography and logo usage rules.' },
    { title: 'Website UX and UI', body: 'Page structure and visual design in Figma.' },
    { title: 'Development', body: 'React, TypeScript and Tailwind CSS, with Claude Code to move faster.' },
];

const problems = [
    { title: 'Hard to explain', body: 'A technical product that has to make sense to senior buyers quickly.' },
    { title: 'Easy to mistake', body: 'It had to read as decision intelligence, not another dashboard or BI tool.' },
    { title: 'No identity', body: 'The old logo was a generic AI icon with no link to the company.' },
];

const decisions = [
    { problem: 'A technical product that is hard to explain', did: 'Open with one plain promise: “Decide Fast, Decide Right”.' },
    { problem: 'It could be read as just another dashboard', did: 'Name the buyer’s problem first, then show the decision engine as the answer.' },
    { problem: 'Many systems and layers to understand', did: 'Show the platform as one flow, from data sources to decisions.' },
    { problem: 'Seven capabilities can overwhelm', did: 'Introduce them one card at a time, in one illustration style.' },
    { problem: 'More solution pages to come', did: 'Reuse one page structure for Inventory and Procurement.' },
    { problem: 'Dense content on a small screen', did: 'Re-break headlines and stack layers into one column.' },
];

const SideNav = () => {
    const [active, setActive] = useState(sections[0].id);

    useEffect(() => {
        const io = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
            // a thin band a third of the way down the screen decides the current section
            { rootMargin: '-30% 0px -69% 0px' },
        );
        sections.forEach(({ id }) => { const el = document.getElementById(id); if (el) io.observe(el); });
        return () => io.disconnect();
    }, []);

    return (
        <nav aria-label="Case study sections" className="hidden lg:block w-52 shrink-0">
            <ul className="sticky top-10 flex flex-col gap-1 py-20">
                {sections.map((s) => (
                    <li key={s.id}>
                        <a
                            href={`#${s.id}`}
                            aria-current={active === s.id ? 'true' : undefined}
                            className={`block border-l-2 pl-4 py-2 font-manrope text-sm transition-colors ${active === s.id ? 'border-[#FF7600] text-[#0D1738]' : 'border-[#0D1738]/10 text-[#5B6472] hover:text-[#0D1738]'}`}
                        >
                            {s.label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

// One titled block of the case study.
const Section = ({ id, label, title, children }: { id: string; label: string; title: string; children: React.ReactNode }) => (
    <section id={id} className="scroll-mt-6 py-16 md:py-24 border-b border-[#0D1738]/10 flex flex-col gap-10">
        <div className="flex flex-col gap-4">
            <Label>{label}</Label>
            <motion.h2 {...fadeUp} className="font-manrope text-3xl md:text-[40px] font-semibold tracking-tight leading-[1.15] max-w-2xl">
                {title}
            </motion.h2>
        </div>
        {children}
    </section>
);

const container = 'px-6 xs:px-4 md:px-12 xl:px-16';

/* ---------- page ---------- */

const Superatom = () => {
    usePageMeta(
        'Superatom AI: Brand & Website | Oendrila Roy',
        'Rebrand and website design and development for Superatom AI, an enterprise decision intelligence company for supply chains.'
    );

    return (
        <div className="text-[#0D1738]">
            {/* ── Opening panel ─────────────────────────────────────── */}
            <section className="relative overflow-hidden flex flex-col md:min-h-[100svh]" style={gridTexture}>

                <div className={`relative ${container} pt-28 md:pt-28 flex justify-between items-baseline gap-4 font-manrope text-sm text-[#3B4460]`}>
                    <p>Brand identity &amp; website</p>
                    <p className="text-2xl md:text-3xl font-light text-[#0D1738] leading-none">&rsquo;26</p>
                </div>

                <div className={`relative ${container} flex-1 min-h-[52vh] md:min-h-0 flex flex-col justify-center items-center text-center gap-8 py-16 md:py-10`}>
                    <h1 className="sr-only">Superatom AI: brand identity and website</h1>
                    <motion.div {...fadeUp}>
                        <Wordmark variant="color" className="w-[80vw] md:w-[62vw] xl:w-[860px]" />
                    </motion.div>
                    <motion.p {...fadeUp} className="font-manrope text-lg md:text-2xl font-light text-[#3B4460] max-w-xl">
                        Decide fast, decide right,{' '}
                        <span className="font-semibold bg-clip-text text-transparent" style={{ backgroundImage: GRADIENT }}>every time.</span>
                    </motion.p>
                </div>

                {/* Facts strip */}
                <div className={`relative ${container} border-t border-[#0D1738]/10 py-8 md:py-10 grid grid-cols-2 md:grid-cols-12 gap-x-6 gap-y-8`}>
                    <div className="col-span-2 md:col-span-4 flex flex-col gap-3">
                        <Label>Overview</Label>
                        <p className="font-manrope text-sm leading-relaxed text-[#3B4460] max-w-sm">
                            A full rebrand and a new website for Superatom AI, an enterprise decision intelligence
                            company for supply chains. Designed in Figma and built in React.
                        </p>
                    </div>
                    {facts.map((f) => (
                        <div key={f.label} className="md:col-span-2 flex flex-col gap-3">
                            <Label>{f.label}</Label>
                            <ul className="font-manrope text-sm leading-relaxed text-[#1B2444]">
                                {f.items.map((i) => <li key={i}>{i}</li>)}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Case study, with side menu ───────────────────────── */}
            <div className={`${container} flex gap-12 xl:gap-20`}>
                <SideNav />
                <div className="flex-1 min-w-0 max-w-5xl">

                    <Section id="overview" label="Overview" title="A new identity and website for a decision intelligence company.">
                        <p className="font-manrope text-lg leading-relaxed text-[#3B4460] max-w-2xl">
                            Superatom AI connects a company&rsquo;s ERP and data systems into one intelligence layer and
                            turns insights into decisions teams can act on. I was brought in to rebrand the company and
                            to design and build a website that could win the trust of enterprise buyers and investors.
                        </p>
                        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#0D1738]/10 rounded-xl overflow-hidden">
                            {metrics.map((m) => (
                                <div key={m.label} className="flex flex-col-reverse justify-end gap-2 p-6" style={{ backgroundColor: '#FFFDF9' }}>
                                    <dt className="font-manrope text-sm text-[#4A5568]">{m.label}</dt>
                                    <dd className="font-manrope text-4xl font-semibold bg-clip-text text-transparent w-fit" style={{ backgroundImage: GRADIENT }}>{m.value}</dd>
                                </div>
                            ))}
                        </dl>
                        <div className="flex flex-col gap-5">
                            <Label>My contributions</Label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {contributions.map((c) => (
                                    <div key={c.title} className="rounded-xl border border-[#0D1738]/10 p-6 flex flex-col gap-2">
                                        <h3 className="font-manrope text-lg font-semibold">{c.title}</h3>
                                        <p className="font-manrope text-sm leading-relaxed text-[#4A5568]">{c.body}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <img src={heroImage} alt="Superatom AI website homepage on desktop and mobile" className="w-full h-auto rounded-xl" />
                    </Section>

                    <Section id="problem" label="Problem" title="Explaining a complex product to senior buyers, fast.">
                        <StoryIllustration />
                        <p className="font-manrope text-lg leading-relaxed text-[#3B4460] max-w-2xl">
                            The audience is Chief Supply Chain Officers and CIOs at large industrial enterprises, and investors.
                        </p>
                        <ol className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {problems.map((p, i) => (
                                <li key={p.title} className="rounded-xl p-6 flex flex-col gap-3" style={{ backgroundColor: '#FFFDF9' }}>
                                    <p className="font-manrope text-4xl font-light text-[#4630CA] leading-none">{String(i + 1).padStart(2, '0')}</p>
                                    <h3 className="font-manrope text-lg font-semibold">{p.title}</h3>
                                    <p className="font-manrope text-sm leading-relaxed text-[#4A5568]">{p.body}</p>
                                </li>
                            ))}
                        </ol>
                        <motion.p {...fadeUp} className="rounded-xl p-8 md:p-10 text-white font-manrope text-xl md:text-2xl leading-snug" style={{ backgroundColor: PURPLE }}>
                            How might we explain a technical product clearly, so buyers see decision intelligence and not another dashboard?
                        </motion.p>
                    </Section>

                    <Section id="scope" label="Scope" title="Building the brand and the website in parallel.">
                        <p className="font-manrope text-lg leading-relaxed text-[#3B4460] max-w-2xl">
                            With the first pages due in three weeks, brand and website moved together, not one after the other.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="rounded-xl border border-[#FF7600]/50 p-6 flex flex-col gap-2">
                                <Label>At launch</Label>
                                <p className="font-manrope text-base leading-relaxed text-[#1B2444]">Brand foundations, then the core pages, with static graphics.</p>
                            </div>
                            <div className="rounded-xl border border-[#0D1738]/10 p-6 flex flex-col gap-2">
                                <Label>Planned for later</Label>
                                <p className="font-manrope text-base leading-relaxed text-[#4A5568]">Animated versions of the graphics.</p>
                            </div>
                        </div>
                        <div className="flex flex-col gap-4">
                            <Label>Build order</Label>
                            <ol className="flex flex-wrap gap-2">
                                {pageOrder.map((p, i) => (
                                    <li key={p} className="font-manrope text-sm rounded-full border border-[#0D1738]/15 px-4 py-2 text-[#1B2444]">
                                        <span className="text-[#5B6472] mr-2">{String(i + 1).padStart(2, '0')}</span>
                                        {p}
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </Section>

                    <Section id="user-flow" label="User flow" title="From a first look to a demo request.">
                        <UserFlow />
                    </Section>

                    <Section id="identity" label="Design decision · Identity" title="A story, not a sparkle.">
                        <p className="font-manrope text-lg leading-relaxed text-[#3B4460] max-w-2xl">
                            Small decisions build into enterprise-wide ones, the way atoms build into molecules. That one idea
                            carries the whole identity.
                        </p>
                        <div className="rounded-xl overflow-hidden flex flex-col text-white" style={{ backgroundColor: PURPLE }}>
                            <ol className="flex-1 flex flex-col">
                        {stages.map((st, i) => (
                            <motion.li
                                {...fadeUp}
                                key={st.label}
                                className={`px-6 md:px-10 py-8 [&:not(:first-child)]:border-t border-white/15 grid grid-cols-[96px_1fr] md:grid-cols-[132px_1fr] gap-6 md:gap-10 items-center`}
                            >
                                <Network net={st.net} className="w-full" />
                                <div className="flex flex-col gap-1.5">
                                    <p className="font-grotesk uppercase text-[10px] tracking-[0.18em] text-white/75">
                                        {String(i + 1).padStart(2, '0')} · {st.label}
                                    </p>
                                    <p className="font-manrope text-lg md:text-xl font-semibold">{st.title}</p>
                                    <p className="font-manrope text-sm text-white/80 leading-relaxed max-w-xs">{st.body}</p>
                                </div>
                            </motion.li>
                        ))}
                    </ol>
                        </div>
                        <div className="rounded-xl overflow-hidden">
                            <section className="grid grid-cols-1 md:grid-cols-3">
                {[
                    { variant: 'color' as const, bg: '#F8FAFD', label: 'Full colour · white or light', labelColor: 'text-[#5B6472]' },
                    { variant: 'dark' as const, bg: NAVY, label: 'Dark version · solid navy or black', labelColor: 'text-[#9AA3C7]' },
                    { variant: 'white' as const, bg: PURPLE, label: 'All-white · purple backgrounds', labelColor: 'text-white/80' },
                ].map((p) => (
                    <div key={p.variant} className="relative aspect-[4/3] flex items-center justify-center" style={{ backgroundColor: p.bg }}>
                        <Wordmark variant={p.variant} className="w-[62%] max-w-[360px]" />
                        <p className={`absolute bottom-6 left-6 font-grotesk uppercase text-[10px] tracking-[0.18em] ${p.labelColor}`}>{p.label}</p>
                    </div>
                ))}
            </section>
            <section className={`pt-8 grid grid-cols-1 sm:grid-cols-3 gap-8`}>
                {[
                    { k: 'super', v: 'Heavy weight in navy. Carries the name with confidence.' },
                    { k: 'atom', v: 'Light weight in purple. The building block, lighter and open.' },
                    { k: 'AI box', v: 'An orange outlined box. The only orange in the logo.' },
                ].map((r) => (
                    <div key={r.k} className="flex flex-col gap-2">
                        <Label>{r.k}</Label>
                        <p className="font-manrope text-sm text-[#4A5568]">{r.v}</p>
                    </div>
                ))}
            </section>
                        </div>
                    </Section>

                    <Section id="colour-type" label="Design decision · Colour & type" title="A focused palette, led by deep navy.">
                        <div className="rounded-xl overflow-hidden">
                            <section>
                <div className="grid grid-cols-2 md:grid-cols-[2fr_1.4fr_1fr_1fr]">
                    {swatches.map((s) => (
                        <div key={s.name} className={`h-56 md:h-64 p-6 flex flex-col justify-between border-t ${s.border} ${s.text}`} style={{ backgroundColor: s.hex }}>
                            <p className="font-grotesk uppercase text-[10px] tracking-[0.18em] opacity-75">{s.role}</p>
                            <div className="flex flex-col gap-1">
                                <p className="font-manrope font-semibold text-lg">{s.name}</p>
                                <p className="font-grotesk text-xs uppercase tracking-widest opacity-75">{s.hex}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="h-3" style={{ backgroundImage: GRADIENT }} aria-hidden />

                {/* Tints and shades */}
                <div className={`py-8 flex flex-col gap-4`}>
                    <Label>Tints &amp; shades</Label>
                    <p className="font-manrope text-sm text-[#4A5568] max-w-md">
                        Each brand colour runs from 100 to 900, with 500 as the brand value, so the website has a
                        tone for every surface, border and state.
                    </p>
                </div>
                <div className="flex flex-col">
                    {ramps.map((r) => (
                        <div key={r.name} className="flex flex-col md:flex-row">
                            <p className={`md:w-24 shrink-0 py-3 md:py-0 md:self-center font-manrope text-sm text-[#1B2444]`}>{r.name}</p>
                            <div className="grid grid-cols-9 flex-1">
                                {r.steps.map((hex, i) => (
                                    <div
                                        key={`${r.name}-${i}`}
                                        className={`h-20 md:h-28 p-2 md:p-3 flex flex-col justify-end ${i < r.light ? 'text-[#0D1738]' : 'text-white'} ${i === 4 ? 'ring-2 ring-inset ring-white/70' : ''}`}
                                        style={{ backgroundColor: hex }}
                                    >
                                        <p className="font-manrope text-[11px] md:text-sm font-semibold">{(i + 1) * 100}</p>
                                        <p className="hidden md:block font-grotesk text-[10px] uppercase tracking-wider opacity-75">{hex}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                    <div className="flex flex-col md:flex-row">
                        <p className={`md:w-24 shrink-0 py-3 md:py-0 md:self-center font-manrope text-sm text-[#1B2444]`}>Neutral</p>
                        <div className="grid grid-cols-3 md:grid-cols-6 flex-1">
                            {neutrals.map((n, i) => (
                                <div key={n.name} className={`h-20 md:h-28 p-2 md:p-3 flex flex-col justify-end ${i < 2 ? 'text-[#0D1738]' : 'text-white'}`} style={{ backgroundColor: n.hex }}>
                                    <p className="font-manrope text-[11px] md:text-sm font-semibold">{n.name}</p>
                                    <p className="font-grotesk text-[10px] uppercase tracking-wider opacity-75">{n.hex}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
                        </div>
                        <section className={`pt-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end`}>
                <div className="lg:col-span-5 flex flex-col gap-4">
                    <Label>Typeface</Label>
                    <p className="font-manrope font-light text-[140px] md:text-[170px] leading-[0.8] tracking-tight">Aa</p>
                </div>
                <div className="lg:col-span-7 flex flex-col">
                    <p className="font-manrope text-4xl md:text-5xl font-semibold tracking-tight pb-8">Manrope</p>
                    {weights.map((w) => (
                        <div key={w.label} className="flex items-baseline justify-between gap-6 py-4 border-t border-[#0D1738]/10">
                            <p className={`font-manrope ${w.w} text-xl md:text-2xl truncate`}>Decide fast, decide right</p>
                            <p className="font-grotesk uppercase text-[10px] tracking-[0.18em] text-[#5B6472] shrink-0">{w.label}</p>
                        </div>
                    ))}
                    <p className="font-manrope text-sm text-[#5B6472] pt-4 border-t border-[#0D1738]/10 break-all">
                        ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789
                    </p>
                </div>
            </section>
                    </Section>

                    <Section id="website" label="Design decision · Website" title="Each problem, and what I did about it.">
                        <motion.div {...fadeUp}>
                            <WalkthroughVideo />
                        </motion.div>
                        <dl className="flex flex-col">
                            {decisions.map((d) => (
                                <div key={d.problem} className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-8 py-5 border-t border-[#0D1738]/10">
                                    <dt className="font-manrope text-base text-[#994700]">{d.problem}</dt>
                                    <dd className="font-manrope text-base font-semibold">{d.did}</dd>
                                </div>
                            ))}
                        </dl>
                    </Section>

                    <Section id="status" label="Where it stands" title="Launched first, animating next.">
                        <p className="font-manrope text-lg leading-relaxed text-[#3B4460] max-w-2xl">
                            The brand foundations and the main website pages are designed and built. The remaining
                            solution pages and the animated graphics are next.
                        </p>
                    </Section>
                </div>
            </div>

            {/* ── Closing ───────────────────────────────────────────── */}
            <section className="relative overflow-hidden border-t border-[#0D1738]/10" style={gridTexture}>
                <div className={`relative ${container} py-24 md:py-36 grid grid-cols-1 lg:grid-cols-12 gap-10`}>
                    <div className="lg:col-span-7">
                        <motion.p {...fadeUp} className="font-manrope text-5xl md:text-7xl font-semibold tracking-tight leading-[1.02]">
                            Decide fast,
                            <br />
                            decide right,
                            <br />
                            <span className="bg-clip-text text-transparent" style={{ backgroundImage: GRADIENT }}>every time.</span>
                        </motion.p>
                    </div>
                </div>
            </section>

            <div className="text-foreground">
                <NextProject currentSlug="superatom" />
            </div>
        </div>
    );
};

export default Superatom;
