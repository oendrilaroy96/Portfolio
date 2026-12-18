import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import NextProject from '../../components/NextProject';
import { fadeUp, Heading, SectionHeader } from '../../components/project/CaseStudyTypography';
import heroCollage from '../../assets/Projects/Mindlabs/HeroImg.webp';
import datasheetBefore from '../../assets/Projects/Mindlabs/Datasheet_Before.webp';
import datasheetAfter from '../../assets/Projects/Mindlabs/Datasheet_After.webp';
import packagingBefore from '../../assets/Projects/Mindlabs/Packaging_Before.webp';
import packagingAfter from '../../assets/Projects/Mindlabs/Packaging_After.webp';
import brandFoundation from '../../assets/Projects/Mindlabs/Visual_Foundation.webp';
import websiteScreenshot from '../../assets/Projects/Mindlabs/website-screenshot.webp';
import websiteVideo from '../../assets/Projects/Mindlabs/website-video.mp4';
import productPackaging from '../../assets/Projects/Mindlabs/Packaging.webp';
import overviewDashboard from '../../assets/Projects/Mindlabs/Mindlabs_Dashboard.webp';
import salesView from '../../assets/Projects/Mindlabs/Sales_Dashboard.webp';
import exhibition from '../../assets/Projects/Mindlabs/Exhibition.webp';
import pitchDeck from '../../assets/Projects/Mindlabs/Marketing_Materials.webp';
import usePageMeta from '../../components/usePageMeta';

/* Plain image (no hover zoom or pan). Same props as ZoomImage so the layout
   containers stay unchanged. */
const CaseImage = ({ src, alt, className = '', imgClassName = '', fit = 'contain' }: {
    src: string; alt: string; className?: string; imgClassName?: string; fit?: 'contain' | 'cover';
}) => (
    <div className={`overflow-hidden ${className}`}>
        <img
            src={src}
            alt={alt}
            loading="lazy"
            className={`${fit === 'cover' ? 'w-full h-full object-cover' : 'w-full h-auto object-contain'} ${imgClassName}`}
        />
    </div>
);

/* ---------- shared bits (per Figma node 264:6732 "Mindlabs Case Study") ---------- */


/* ---------- icons (simple line icons, inherit text colour) ---------- */

const Icon = ({ d, className = 'w-6 h-6' }: { d: string; className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <path d={d} />
    </svg>
);
const ICONS = {
    device: 'M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm3 14h4M9 7h6v5H9z',
    cloud: 'M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6.1 9.5 4.25 4.25 0 0 0 7 18Z',
    truck: 'M3 6h11v9H3zM14 9h4l3 3v3h-7M7 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z',
    box: 'M12 3 3 7.5v9L12 21l9-4.5v-9L12 3Zm0 0v18M3 7.5l9 4.5 9-4.5',
    clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v4l3 2',
    palette: 'M12 3a9 9 0 0 0 0 18c1.1 0 1.5-.8 1.5-1.5 0-1.2-.9-1.5-.9-2.6 0-.9.7-1.4 1.6-1.4H16a5 5 0 0 0 5-5c0-4-4-7.5-9-7.5ZM7.5 11.5h.01M10 7.5h.01M15 7.5h.01',
    layers: 'M12 3 2 8l10 5 10-5-10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5',
    bolt: 'M13 2 4 14h7l-1 8 9-12h-7l1-8Z',
    printer: 'M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v7H6z',
    user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0',
    check: 'M5 12.5 10 17l9-10',
    chat: 'M4 5h16v11H8l-4 4V5Z',
    search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 5 5',
    star: 'm12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z',
    doc: 'M7 3h7l5 5v13H7V3Zm7 0v5h5M10 13h6M10 17h6',
};

/* ---------- data ---------- */

const heroMeta = [
    { label: 'Role', value: 'UI/UX Designer' },
    { label: 'Duration', value: 'Aug 2025 – Oct 2026' },
    { label: 'Team', value: 'Founder • Industrial Designer • Developers' },
    { label: 'Scope', value: 'Brand system • Packaging • Datasheets • Decks • Exhibitions • Website • Dashboards' },
];

const tocSections = [
    { id: 'problem', label: '01', title: 'The Problem' },
    { id: 'role', label: '02', title: 'Role & Constraints' },
    { id: 'deep-dive', label: '03', title: 'Deep Dive: Datasheet' },
    { id: 'packaging', label: '04', title: 'Deep Dive: Packaging' },
    { id: 'decisions', label: '05', title: 'Key Decisions' },
    { id: 'work', label: '06', title: 'The Work' },
    { id: 'outcomes', label: '07', title: 'Outcome & Reflection' },
];

/* Datasheet: each original problem paired with the change that fixed it */
const dsPairs = [
    { problem: 'Two dense paragraphs', change: 'One short intro with key terms in bold, features as icon groups' },
    { problem: 'Banner photos, screens and device competing for attention', change: 'Device image and product name as the clear focal point' },
    { problem: 'Uneven spacing between blocks', change: 'Clear sections on one spacing & alignment grid' },
];
const dsValidation = [
    'Founder approved it and it was rolled out across all 3 products',
    'Sales team found it easier to explain the products',
    'Printed and handed out at exhibitions',
];

/* Packaging: same format as the datasheet deep dive */
const pkPairs = [
    { problem: 'Bulky box', change: 'A more compact box, sized to each product' },
    { problem: 'Unclear, product hard to identify', change: 'Product name large on the lid' },
    { problem: 'Did not match anything else', change: 'Same logo, colours and layout as the datasheets, decks and website' },
    { problem: 'Looked cheap', change: 'A dark, minimal lid with one orange band' },
];
const pkValidation = [
    'Founder approved it and it went into production',
    'The same design was reused for the white-label and co-brand partner versions',
];

const decisions = [
    { chose: 'Extend the existing brand', over: 'Start a new identity', why: 'Products were already in the market, so I kept the primary colour and built on it.' },
    { chose: 'Reusable templates', over: 'Design every piece from scratch', why: 'The team could reuse layouts across packaging, banners & standees without a designer.' },
];

const delivered = [
    { value: '20+', label: 'Design assets' },
    { value: '3', label: 'Brand identities (MindLabs, co-brand, white-label)' },
    { value: '2', label: 'Internal dashboards' },
    { value: '1', label: 'Website, designed & developed' },
];

const achieved = [
    'One packaging structure reused for MindLabs, a white-label version and a co-brand',
    'One deck structure reused across four industries',
    'New datasheet adopted for all 3 products, used by sales and at exhibitions',
    'Both dashboards in internal use',
];

/* ---------- small layout helpers ---------- */

const Label = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
    <p className={`font-grotesk uppercase text-[#6b6962] text-[11px] tracking-[0.15em] ${className}`}>{children}</p>
);

const P = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
    <p className={`font-grotesk text-base text-[#2e2c28] leading-relaxed max-w-2xl ${className}`}>{children}</p>
);


/* ---------- page ---------- */

// Looping website preview with a visible pause/play control (WCAG 2.2.2).
// Starts paused for people who ask for reduced motion.
const LoopingVideo = ({ src, poster, label }: { src: string; poster: string; label: string }) => {
    const ref = useRef<HTMLVideoElement>(null);
    const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const [playing, setPlaying] = useState(!reduce);
    const toggle = () => {
        const v = ref.current;
        if (!v) return;
        if (v.paused) { v.play(); setPlaying(true); } else { v.pause(); setPlaying(false); }
    };
    return (
        <>
            <video ref={ref} src={src} poster={poster} autoPlay={!reduce} loop muted playsInline aria-label={label} className="absolute inset-0 w-full h-full object-cover" />
            <button
                type="button"
                onClick={toggle}
                aria-label={playing ? 'Pause website video' : 'Play website video'}
                className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#1a1916]/80 text-white flex items-center justify-center hover:bg-[#1a1916] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mindlabs-orange"
            >
                {playing ? (
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
                ) : (
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>
                )}
            </button>
        </>
    );
};


const Mindlabs = () => {
    usePageMeta('MindLabs: Brand System, Datasheets & Packaging | Oendrila Roy', 'How Oendrila Roy built and applied one visual system across packaging, datasheets, decks, exhibitions, a website and internal dashboards for MindLabs, an IoT supply chain company.');
    const [activeId, setActiveId] = useState(tocSections[0].id);

    useEffect(() => {
        const onScroll = () => {
            const line = window.innerHeight * 0.3;
            let current = tocSections[0].id;
            for (const s of tocSections) {
                const el = document.getElementById(s.id);
                if (el && el.getBoundingClientRect().top <= line) current = s.id;
            }
            setActiveId(current);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, []);

    const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <div>
            {/* Hero: a grid-paper band holds the heading; the collage overlaps its bottom edge */}
            {/* transparent: the site-wide grid (and its cursor glow) shows through, same as the homepage */}
            <section className="pb-28 md:pb-[230px]">
                <div className="pt-10 md:pt-20 px-6 xs:px-4 md:px-12 xl:px-16 max-w-[1400px] mx-auto flex flex-col gap-5 md:gap-6">
                    <motion.p {...fadeUp} className="font-grotesk uppercase text-[#6b6962] text-[11px] tracking-[0.15em]">
                        UI/UX Designer · MindLabs · Aug 2025 — Oct 2026
                    </motion.p>
                    <Heading level={1} className="sm:!text-4xl md:!text-5xl lg:!text-[56px] md:!leading-[1.1] w-full md:max-w-4xl lg:max-w-5xl">
                        Creating a{' '}
                        <span className="relative inline-block after:absolute after:left-[2%] after:right-[2%] after:-bottom-1 md:after:-bottom-1.5 after:h-1.5 md:after:h-2 after:rounded-full after:bg-mindlabs-orange">
                            Visual System
                        </span>{' '}
                        for MindLabs
                    </Heading>
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 md:gap-14">
                        <P className="!max-w-2xl">
                            MindLabs makes IoT devices and software that track goods through the supply chain. I owned
                            design across the company: I built one visual system and applied it to packaging, datasheets,
                            decks, exhibitions, the website and two internal dashboards.
                        </P>
                        <dl className="flex flex-wrap gap-x-10 gap-y-4 shrink-0">
                            {heroMeta.filter((m) => m.label === 'Role' || m.label === 'Team').map((m) => (
                                <div key={m.label} className="flex flex-col gap-1">
                                    <dt className="font-grotesk uppercase text-mindlabs-orange text-[10px] tracking-widest">{m.label}</dt>
                                    <dd className="font-grotesk text-[#1a1916] text-sm leading-snug">{m.value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </section>

            {/* the cream page starts below the hero; flow-root keeps the collage's negative margin from pulling the cream up */}
            <div className="flow-root">
            <motion.div {...fadeUp} className="relative z-10 max-w-[1400px] mx-auto px-6 xs:px-4 md:px-12 xl:px-16 -mt-20 md:-mt-[180px]">
                <img src={heroCollage} alt="MindLabs devices, packaging, website, dashboard, standee and brochure" className="w-full h-auto rounded-xl md:rounded-2xl shadow-[0_30px_60px_-34px_rgba(0,0,0,0.45)]" />
            </motion.div>

            <div className="max-w-[1400px] mx-auto px-6 xs:px-4 md:px-12 xl:px-16 grid grid-cols-1 lg:grid-cols-[190px_1fr] gap-8 lg:gap-12">
                <aside className="hidden lg:block pt-20 pb-10 lg:sticky lg:top-0 lg:self-start lg:h-fit">
                    <nav aria-label="Case study sections" className="flex flex-col gap-2.5">
                        <p className="font-grotesk uppercase text-[#6b6962] text-[11px] tracking-[0.15em] mb-1">Contents</p>
                        {tocSections.map((s) => (
                            <a
                                key={s.id}
                                href={`#${s.id}`}
                                onClick={(e) => scrollToSection(e, s.id)}
                                aria-current={activeId === s.id ? 'true' : undefined}
                                className={`flex items-baseline gap-3 font-grotesk text-sm transition-colors ${activeId === s.id ? 'text-mindlabs-orange' : 'text-[#5f5f5f] hover:text-mindlabs-orange'}`}
                            >
                                <span className="text-xs">{s.label}</span>
                                <span>{s.title}</span>
                            </a>
                        ))}
                    </nav>
                </aside>

                <main className="flex flex-col min-w-0">
                    {/* 01 — Problem: large image, short explanation */}
                    <section id="problem" className="pt-10 md:pt-16 pb-12 md:pb-16 flex flex-col gap-8">
                        <SectionHeader number="01" label="The Problem" />
                        <div className="rounded-2xl bg-mindlabs-blue text-white p-8 md:p-12 flex flex-col gap-10">
                            <p className="font-fraunces text-2xl md:text-[40px] !leading-tight max-w-4xl">
                                MindLabs had a colour, but not a system. Every touchpoint looked different, read differently and made good products look cheap.
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 pt-8 border-t border-white/25">
                                <div className="flex flex-col gap-2">
                                    <p className="font-grotesk uppercase text-[11px] tracking-[0.15em] text-white/90">For the business</p>
                                    <p className="font-grotesk text-base leading-snug">Buyers judge a hardware company by what they see. Inconsistent material made it harder to build trust.</p>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <p className="font-grotesk uppercase text-[11px] tracking-[0.15em] text-white/90">For buyers &amp; visitors</p>
                                    <p className="font-grotesk text-base leading-snug">Dense, unstructured information made technical products hard to understand and compare.</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 02 — Role & constraints: compact text */}
                    <section id="role" className="pt-12 md:pt-16 pb-12 md:pb-16 flex flex-col gap-6">
                        <SectionHeader number="02" label="Role & Constraints">
                            <Heading fontClassName="font-fraunces-semibold">What I owned, and what I had to work around.</Heading>
                        </SectionHeader>
                        <div className="flex flex-col gap-10">
                            <div className="grid grid-cols-1 md:grid-cols-3 md:divide-x divide-[#e4e3de] border-y border-[#e4e3de]">
                                <div className="py-6 md:pr-6 flex flex-col gap-3">
                                    <p className="font-grotesk uppercase text-mindlabs-orange text-[11px] tracking-[0.15em]">Designed &amp; built</p>
                                    <p className="font-fraunces text-2xl text-[#1a1916]">Website</p>
                                </div>
                                <div className="py-6 md:px-6 flex flex-col gap-3">
                                    <p className="font-grotesk uppercase text-mindlabs-orange text-[11px] tracking-[0.15em]">Designed</p>
                                    <ul className="flex flex-col gap-1.5 font-grotesk text-base text-[#1a1916]">
                                        <li>Brand system &amp; guidelines</li><li>Packaging graphics</li><li>Datasheets</li><li>Pitch decks</li><li>Exhibition graphics</li><li>2 internal dashboards</li>
                                    </ul>
                                </div>
                                <div className="py-6 md:pl-6 flex flex-col gap-3">
                                    <p className="font-grotesk uppercase text-[#6b6962] text-[11px] tracking-[0.15em]">Worked with</p>
                                    <ul className="flex flex-col gap-3 font-grotesk text-sm text-[#1a1916]">
                                        <li><span className="font-medium">Founder</span><br /><span className="text-[#6b6962]">Reviewed &amp; approved</span></li>
                                        <li><span className="font-medium">Industrial designer</span><br /><span className="text-[#6b6962]">Packaging structure</span></li>
                                        <li><span className="font-medium">Developers</span><br /><span className="text-[#6b6962]">Built the dashboards</span></li>
                                    </ul>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                {[
                                { icon: ICONS.box, t: 'Already shipping', d: 'Products were live. No clean slate.' },
                                { icon: ICONS.clock, t: 'Packaging first', d: 'It had the nearest deadline.' },
                                { icon: ICONS.palette, t: 'Keep the colour', d: 'The existing orange had to stay.' },
                                { icon: ICONS.bolt, t: 'Build in 5 days', d: '10 days to design, 5 to develop, with Claude.' },
                            ].map((c) => (
                                    <div key={c.t} className="rounded-xl border border-[#e4e3de] bg-white p-5 flex flex-col gap-3">
                                        <span className="text-mindlabs-orange"><Icon d={c.icon} className="w-7 h-7" /></span>
                                        <p className="font-fraunces text-lg text-[#1a1916] !leading-tight">{c.t}</p>
                                        <p className="font-grotesk text-xs text-[#6b6962] leading-snug">{c.d}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </section>

                    {/* 03 — Deep dive: datasheet */}
                    <section id="deep-dive" className="pt-12 md:pt-16 pb-12 md:pb-16 flex flex-col gap-8">
                        <SectionHeader number="03" label="Deep Dive">
                            <Heading fontClassName="font-fraunces-semibold">Redesigning the product datasheet</Heading>
                        </SectionHeader>
                        <P>
                            The datasheet is what buyers keep after a sales conversation and what visitors pick up at
                            exhibitions. The sales team, the founder and my own audit all pointed to the same thing:
                            it was hard to scan.
                        </P>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="relative rounded-xl overflow-hidden border border-[#e4e3de]">
                                <CaseImage src={datasheetBefore} alt="Old Mindlabs Anchor datasheet: photo banner, two dense paragraphs, feature icon row and Designed for strip" />
                                <span className="absolute top-3 left-3 font-grotesk uppercase text-[10px] tracking-widest bg-white text-[#1a1916] px-2 py-1 rounded">Before</span>
                            </div>
                            <div className="relative rounded-xl overflow-hidden border-2 border-mindlabs-orange">
                                <CaseImage src={datasheetAfter} alt="New Mindlabs Anchor datasheet: large device image, product name banner, short introduction and icon groups" />
                                <span className="absolute top-3 left-3 font-grotesk uppercase text-[10px] tracking-widest bg-mindlabs-orange text-white px-2 py-1 rounded">After</span>
                            </div>
                        </div>

                        {/* problem -> change pairs */}
                        <ol className="flex flex-col divide-y divide-[#e4e3de] border-y border-[#e4e3de]">
                            {dsPairs.map((d, i) => (
                                <li key={d.problem} className="grid grid-cols-[auto_1fr] md:grid-cols-[auto_1fr_auto_1fr] items-center gap-3 md:gap-5 py-4">
                                    <span className="w-7 h-7 rounded-full bg-[#1a1916] text-white font-grotesk text-xs flex items-center justify-center">{i + 1}</span>
                                    <p className="font-grotesk text-sm text-[#6b6962]">{d.problem}</p>
                                    <span className="hidden md:block text-mindlabs-orange text-xl" aria-hidden="true">→</span>
                                    <p className="col-start-2 md:col-start-auto font-grotesk text-sm text-[#1a1916] font-medium">{d.change}</p>
                                </li>
                            ))}
                        </ol>

                        {/* the key decision, full width */}
                        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-stretch gap-4">
                            <div className="rounded-xl bg-white border-2 border-mindlabs-orange p-5 flex flex-col gap-2">
                                <Label className="!text-mindlabs-orange">Chose</Label>
                                <p className="font-fraunces text-xl text-[#1a1916] !leading-tight">Lead with key specs as icons, move detail lower</p>
                            </div>
                            <p className="self-center font-grotesk uppercase text-[#6b6962] text-[11px] tracking-[0.2em] text-center">over</p>
                            <div className="rounded-xl bg-[#f3f2ef] border border-dashed border-[#a9a79e] p-5 flex flex-col gap-2">
                                <Label>Rejected</Label>
                                <p className="font-fraunces text-xl text-[#6b6962] line-through !leading-tight">Keep every spec as it was, just restyle</p>
                            </div>
                        </div>
                        <P>A restyle would have kept the same dense layout. The order of information had to change, not just the look.</P>

                        <div className="rounded-xl bg-mindlabs-blue text-white p-6 flex flex-col gap-4">
                            <p className="font-grotesk uppercase text-[11px] tracking-[0.15em]">Validation</p>
                            <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {dsValidation.map((v) => (
                                    <li key={v} className="flex items-start gap-3">
                                        <span className="mt-0.5 text-mindlabs-orange"><Icon d={ICONS.check} className="w-5 h-5" /></span>
                                        <p className="font-grotesk text-sm leading-snug">{v}</p>
                                    </li>
                                ))}
                            </ul>
                            <p className="font-grotesk text-xs text-white/90">Feedback was informal. No numbers were measured.</p>
                        </div>
                    </section>

                    {/* 04 — Deep dive: packaging */}
                    <section id="packaging" className="pt-12 md:pt-16 pb-12 md:pb-16 flex flex-col gap-8">
                        <SectionHeader number="04" label="Deep Dive">
                            <Heading fontClassName="font-fraunces-semibold">Redesigning the packaging</Heading>
                        </SectionHeader>
                        <P>
                            Packaging was the first priority. The founder asked for it, and my own audit showed the old
                            box was bulky, hard to identify and did not match anything else. I designed the graphics and
                            worked with an industrial designer on the structure.
                        </P>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="relative rounded-xl overflow-hidden border border-[#e4e3de] aspect-square">
                                <CaseImage src={packagingBefore} alt="Old Anchor box: tall white and navy box with a device outline, a Zion logo and the product name in small text at the bottom" fit="cover" className="w-full h-full" />
                                <span className="absolute top-3 left-3 font-grotesk uppercase text-[10px] tracking-widest bg-white text-[#1a1916] px-2 py-1 rounded">Before</span>
                            </div>
                            <div className="relative rounded-xl overflow-hidden border-2 border-mindlabs-orange aspect-square">
                                <CaseImage src={packagingAfter} alt="New Anchor box: compact dark box with the mindlabs Anchor name large at the top and an orange Real-Time Supply Chain Visibility band" fit="cover" className="w-full h-full" />
                                <span className="absolute top-3 left-3 font-grotesk uppercase text-[10px] tracking-widest bg-mindlabs-orange text-white px-2 py-1 rounded">After</span>
                            </div>
                        </div>

                        <ol className="flex flex-col divide-y divide-[#e4e3de] border-y border-[#e4e3de]">
                            {pkPairs.map((d, i) => (
                                <li key={d.problem} className="grid grid-cols-[auto_1fr] md:grid-cols-[auto_1fr_auto_1fr] items-center gap-3 md:gap-5 py-4">
                                    <span className="w-7 h-7 rounded-full bg-[#1a1916] text-white font-grotesk text-xs flex items-center justify-center">{i + 1}</span>
                                    <p className="font-grotesk text-sm text-[#6b6962]">{d.problem}</p>
                                    <span className="hidden md:block text-mindlabs-orange text-xl" aria-hidden="true">→</span>
                                    <p className="col-start-2 md:col-start-auto font-grotesk text-sm text-[#1a1916] font-medium">{d.change}</p>
                                </li>
                            ))}
                        </ol>

                        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-stretch gap-4">
                            <div className="rounded-xl bg-white border-2 border-mindlabs-orange p-5 flex flex-col gap-2">
                                <Label className="!text-mindlabs-orange">Chose</Label>
                                <p className="font-fraunces text-xl text-[#1a1916] !leading-tight">One consistent design for every product. Only the size changes.</p>
                            </div>
                            <p className="self-center font-grotesk uppercase text-[#6b6962] text-[11px] tracking-[0.2em] text-center">over</p>
                            <div className="rounded-xl bg-[#f3f2ef] border border-dashed border-[#a9a79e] p-5 flex flex-col gap-2">
                                <Label>Rejected</Label>
                                <p className="font-fraunces text-xl text-[#6b6962] line-through !leading-tight">A different box design for each product</p>
                            </div>
                        </div>
                        <P>One design meant every box looked like part of the same family, and the same structure could be resized for new products and partner versions.</P>

                        {/* partner versions: the co-brand decision sits with the packaging it shaped */}
                        <div className="rounded-xl bg-white border border-[#e4e3de] p-5 md:p-6 grid grid-cols-1 md:grid-cols-[auto_1fr] gap-3 md:gap-6">
                            <Label className="!text-mindlabs-orange md:pt-0.5">Partner versions</Label>
                            <div className="flex flex-col gap-2">
                                <p className="font-grotesk text-sm text-[#1a1916]">
                                    <span className="font-medium">Chose equal weight for both brands</span>{' '}
                                    <span className="text-[#6b6962]">over</span>{' '}
                                    <span className="text-[#6b6962] line-through">a MindLabs-led co-brand</span>
                                </p>
                                <p className="font-grotesk text-sm text-[#2e2c28] leading-snug">
                                    The partner wanted the product to feel like part of their own line.
                                </p>
                            </div>
                        </div>

                        <div className="rounded-xl bg-mindlabs-blue text-white p-6 flex flex-col gap-4">
                            <p className="font-grotesk uppercase text-[11px] tracking-[0.15em]">Validation</p>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {pkValidation.map((v) => (
                                    <li key={v} className="flex items-start gap-3">
                                        <span className="mt-0.5 text-mindlabs-orange"><Icon d={ICONS.check} className="w-5 h-5" /></span>
                                        <p className="font-grotesk text-sm leading-snug">{v}</p>
                                    </li>
                                ))}
                            </ul>
                            <p className="font-grotesk text-xs text-white/90">No numbers were measured.</p>
                        </div>
                    </section>

                    {/* 05 — Key Decisions */}
                    <section id="decisions" className="pt-12 md:pt-16 pb-12 md:pb-16 flex flex-col gap-8">
                        <SectionHeader number="05" label="Key Decisions">
                            <Heading fontClassName="font-fraunces-semibold">Where I chose one path over another.</Heading>
                        </SectionHeader>
                        <ol className="flex flex-col divide-y divide-[#e4e3de] border-y border-[#e4e3de]">
                            {decisions.map((d) => (
                                <li key={d.chose} className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1.4fr] gap-2 md:gap-6 py-5">
                                    <p className="font-grotesk text-sm text-[#1a1916] font-medium flex items-start gap-2"><span className="text-mindlabs-orange mt-0.5"><Icon d={ICONS.check} className="w-4 h-4" /></span>{d.chose}</p>
                                    <p className="font-grotesk text-sm text-[#6b6962] line-through">{d.over}</p>
                                    <p className="font-grotesk text-sm text-[#2e2c28] leading-snug">{d.why}</p>
                                </li>
                            ))}
                        </ol>
                    </section>

                    {/* 05 — The Work, grouped */}
                    <section id="work" className="pt-12 md:pt-16 pb-12 md:pb-16 flex flex-col gap-12">
                        <SectionHeader number="06" label="The Work">
                            <Heading fontClassName="font-fraunces-semibold">The system in practice.</Heading>
                        </SectionHeader>

                        <p className="font-grotesk text-sm text-[#5f5f5f] -mt-6">Website designed and developed by me (live). Dashboards designed by me, built by developers. Packaging graphics with an industrial designer. Exhibition photos are from real MindLabs events.</p>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
                                {/* Brand System - tall, spans 1 col / 2 rows */}
                                <div className="md:row-span-2 flex flex-col gap-2">
                                    <div className="rounded-xl overflow-hidden border border-[#e4e3de] bg-[#f3f2ef] h-full">
                                        <CaseImage src={brandFoundation} alt="Brand system sheet: logo, colour palette and type" fit="cover" imgClassName="object-top" className="w-full h-full" />
                                    </div>
                                    <p className="font-grotesk text-[#6b6962] text-xs">Visual Foundation</p>
                                </div>

                                {/* Website */}
                                <div className="md:col-span-2 flex flex-col gap-2">
                                    <div className="relative rounded-xl overflow-hidden border border-[#e4e3de]" style={{ aspectRatio: '741/369' }}>
                                        <LoopingVideo src={websiteVideo} poster={websiteScreenshot} label="Scrolling through the MindLabs website" />
                                    </div>
                                    <div className="flex justify-between items-center gap-3">
                                        <p className="font-grotesk text-[#6b6962] text-xs">Website</p>
                                        <a href="https://mindlabs.cloud/" target="_blank" rel="noopener noreferrer" className="font-grotesk text-xs text-mindlabs-orange hover:underline underline-offset-4">View Live ↗<span className="sr-only"> (opens in a new tab)</span></a>
                                    </div>
                                </div>

                                {/* Internal dashboards */}
                                <div className="md:col-span-2 flex flex-col gap-2">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <div className="rounded-xl overflow-hidden border border-[#e4e3de] aspect-square">
                                            <CaseImage src={salesView} alt="Internal sales dashboard on desktop and mobile" fit="cover" className="w-full h-full" />
                                        </div>
                                        <div className="rounded-xl overflow-hidden border border-[#e4e3de] aspect-square">
                                            <CaseImage src={overviewDashboard} alt="Internal dashboard on desktop and mobile" fit="cover" className="w-full h-full" />
                                        </div>
                                    </div>
                                    <p className="font-grotesk text-[#6b6962] text-xs">Internal Dashboards</p>
                                </div>

                                {/* Packaging */}
                                <div className="md:col-span-2 flex flex-col gap-2">
                                    <div className="relative rounded-xl overflow-hidden border border-[#e4e3de]" style={{ aspectRatio: '741/369' }}>
                                        <CaseImage src={productPackaging} alt="MindLabs product packaging for Anchor, Go and Lite Plus" fit="cover" className="absolute inset-0" />
                                    </div>
                                    <p className="font-grotesk text-[#6b6962] text-xs">Packaging</p>
                                </div>

                                {/* Exhibition Graphics */}
                                <div className="md:row-span-2 flex flex-col gap-2">
                                    <div className="relative rounded-xl border border-[#e4e3de] h-full overflow-hidden">
                                        <CaseImage src={exhibition} alt="Exhibition booth with standee walls and printed collateral" fit="cover" className="w-full h-full" />
                                    </div>
                                    <p className="font-grotesk text-[#6b6962] text-xs">Exhibition Graphics</p>
                                </div>

                                {/* Pitch Decks */}
                                <div className="md:col-span-2 flex flex-col gap-2">
                                    <div className="relative rounded-xl border border-[#e4e3de] overflow-hidden" style={{ aspectRatio: '741/369' }}>
                                        <CaseImage src={pitchDeck} alt="Pitch deck and print collateral built on the same brand system" fit="cover" className="absolute inset-0" />
                                    </div>
                                    <p className="font-grotesk text-[#6b6962] text-xs">Pitch Deck &amp; Marketing Collateral</p>
                                </div>
                            </div>
                    </section>

                    {/* 06 — Outcome & Reflection */}
                    <section id="outcomes" className="pt-12 md:pt-16 pb-10 flex flex-col gap-8">
                        <SectionHeader number="07" label="Outcome & Reflection">
                            <Heading fontClassName="font-fraunces-semibold">What shipped, and how it was used.</Heading>
                        </SectionHeader>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="flex flex-col gap-4">
                                <Label>What I delivered</Label>
                                <dl className="grid grid-cols-2 gap-4">
                                    {delivered.map((d) => (
                                        <div key={d.label} className="flex flex-col gap-1">
                                            <dt className="font-fraunces text-mindlabs-orange text-4xl">{d.value}</dt>
                                            <dd className="font-grotesk text-sm text-[#1a1916] leading-snug">{d.label}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                            <div className="flex flex-col gap-4">
                                <Label>What it achieved</Label>
                                <ul className="flex flex-col gap-3">
                                    {achieved.map((a) => (
                                        <li key={a} className="flex items-start gap-3">
                                            <span className="mt-0.5 text-mindlabs-orange"><Icon d={ICONS.check} className="w-4 h-4" /></span>
                                            <p className="font-grotesk text-sm text-[#1a1916] leading-snug">{a}</p>
                                        </li>
                                    ))}
                                </ul>
                                <p className="font-grotesk text-xs text-[#6b6962]">No business metrics were tracked. These are results I can show.</p>
                            </div>
                        </div>
                        <div className="rounded-xl bg-white border border-[#e4e3de] p-6 md:p-8 flex flex-col gap-3">
                            <Label>Reflection</Label>
                            <p className="font-sans text-lg md:text-xl text-[#1a1916] leading-snug">
                                On the first print run, colours shifted between vendors. Some worked in RGB, most in CMYK,
                                some needed Pantone, and paper thickness changed colour too.
                            </p>
                            <p className="font-grotesk text-sm text-[#2e2c28] leading-relaxed max-w-2xl">
                                I now treat print proofing and production limits as part of the design from day one,
                                not something to check at the end.
                            </p>
                        </div>
                    </section>
                </main>
            </div>
            <NextProject currentSlug="mindlabs" />
            </div>
        </div>
    );
};

export default Mindlabs;
