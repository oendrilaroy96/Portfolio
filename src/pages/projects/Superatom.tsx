import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import NextProject from '../../components/NextProject';
import ZoomImage from '../../components/project/ZoomImage';
import { fadeUp, Eyebrow, Heading, Body, SectionHeader } from '../../components/project/CaseStudyTypography';
import usePageMeta from '../../components/usePageMeta';
import heroImage from '../../assets/Projects/Superatom/Hero.webp';
import platformImage from '../../assets/Projects/Superatom/Platform.webp';
import featuresImage from '../../assets/Projects/Superatom/Features.webp';
import inventoryImage from '../../assets/Projects/Superatom/Inventory.webp';
import aboutImage from '../../assets/Projects/Superatom/About.webp';

/* ---------- data ---------- */

const heroMeta = [
    { label: 'Role', value: 'Brand & Web Designer, Frontend Developer' },
    { label: 'Timeline', value: 'Sep 2026 – Present' },
    { label: 'Scope', value: 'Logo • Brand Guidelines • Website Design • Website Development' },
    { label: 'Tools', value: 'Figma • React • TypeScript • Tailwind CSS' },
    { label: 'Industry', value: 'Enterprise AI • Supply Chain' },
    { label: 'Status', value: 'In progress' },
];

const tocSections = [
    { id: 'overview', label: '01', title: 'Overview' },
    { id: 'challenge', label: '02', title: 'The Challenge' },
    { id: 'brand', label: '03', title: 'Brand Identity' },
    { id: 'website', label: '04', title: 'Website' },
    { id: 'status', label: '05', title: 'Where It Stands' },
];

const audience = ['Chief Supply Chain Officers', 'CIOs at large industrial enterprises', 'Investors'];

const brandDecisions = [
    {
        title: 'A story, not a sparkle',
        body: 'The old logo was a generic AI icon with no link to the company. The new identity is built on the idea of atoms combining into molecules and larger structures, the same way small decisions build into enterprise-wide ones.',
    },
    {
        title: 'A weight-split wordmark',
        body: '"super" is set heavy and "atom" light, paired with a small "AI" box mark.',
    },
    {
        title: 'A focused palette',
        body: 'Deep navy, a vivid purple and orange, with Manrope as the brand typeface.',
    },
];

const pageOrder = ['Home', 'About', 'How It Works', 'Infrastructure', 'Inventory Intelligence', 'Procurement Intelligence'];

/* ---------- page ---------- */

const Superatom = () => {
    const [activeId, setActiveId] = useState(tocSections[0].id);

    usePageMeta(
        'Superatom AI: Brand & Website | Oendrila Roy',
        'Rebrand and website design and development for Superatom AI, an enterprise decision intelligence company for supply chains.'
    );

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
        <div className="bg-background">
            {/* Hero */}
            <section className="pt-24 md:pt-28 px-6 xs:px-4 md:px-12 xl:px-24 max-w-7xl mx-auto flex flex-col gap-6">
                <Eyebrow>Brand &amp; Web Design · Superatom AI · 2026</Eyebrow>
                <Heading level={1} className="md:!leading-[80px]">
                    A new brand and website <br className="hidden md:block" /> for Superatom AI
                </Heading>
            </section>

            <motion.div {...fadeUp} className="w-full mt-10 md:mt-14">
                <img src={heroImage} alt="Superatom AI website homepage on desktop and mobile" className="w-full h-fit object-cover" />
            </motion.div>

            {/* Sidebar + content */}
            <div className="max-w-7xl mx-auto px-6 xs:px-4 md:px-12 xl:px-24 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-12 xl:gap-20">
                <aside className="flex flex-col gap-10 pt-8 md:pt-10 pb-6 md:pb-10 lg:sticky lg:top-0 lg:self-start lg:h-fit">
                    <div className="hidden md:flex flex-col gap-3">
                        <p className="font-grotesk uppercase text-[#6b6962] text-[11px] tracking-[0.15em]">Contents</p>
                        <nav className="flex flex-col gap-2.5">
                            {tocSections.map((s) => (
                                <a
                                    key={s.id}
                                    href={`#${s.id}`}
                                    onClick={(e) => scrollToSection(e, s.id)}
                                    aria-current={activeId === s.id ? 'true' : undefined}
                                    className={`group flex items-baseline gap-3 font-grotesk text-sm transition-colors ${activeId === s.id ? 'text-superatom-purple' : 'text-[#5f5f5f] hover:text-superatom-purple'}`}
                                >
                                    <span className={`text-xs transition-colors ${activeId === s.id ? 'text-superatom-purple' : 'text-[#6b6962] group-hover:text-superatom-purple'}`}>{s.label}</span>
                                    <span>{s.title}</span>
                                </a>
                            ))}
                        </nav>
                    </div>

                    <div className="flex flex-col gap-5 pt-0 md:pt-8 border-t-0 md:border-t border-[#e4e3de]">
                        <p className="font-grotesk uppercase text-[#6b6962] text-[11px] tracking-[0.15em]">Project Facts</p>
                        <div className="flex flex-col gap-4">
                            {heroMeta.map((m) => (
                                <div key={m.label} className="flex flex-col gap-1">
                                    <p className="font-grotesk uppercase text-[#6b6962] text-[10px] tracking-widest">{m.label}</p>
                                    <p className="font-grotesk text-[#1a1916] text-sm leading-snug">{m.value}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </aside>

                <main className="flex flex-col">
                    {/* 01 — Overview */}
                    <section id="overview" className="pt-14 pb-14 md:pb-20 flex flex-col gap-8 md:gap-6">
                        <SectionHeader number="01" label="Overview" />
                        <div className="flex flex-col gap-5 max-w-2xl">
                            <Body>
                                Superatom AI builds decision intelligence for supply chains. It connects a company&rsquo;s
                                ERP and data systems into one intelligence layer and turns insights into decisions
                                teams can act on.
                            </Body>
                            <Body>
                                I was brought in to rebrand the company and design and build a new website that
                                could win the trust of both enterprise buyers and investors.
                            </Body>
                        </div>
                        <div className="flex flex-col gap-3 pt-2">
                            <p className="font-grotesk uppercase text-[#6b6962] text-[11px] tracking-[0.15em]">My Scope</p>
                            <p className="font-grotesk text-[#1a1916] text-sm leading-relaxed">
                                Logo · Brand guidelines (colour, typography) · Website UX &amp; UI · Frontend development
                            </p>
                        </div>
                    </section>

                    {/* 02 — Challenge */}
                    <section id="challenge" className="pt-14 pb-14 md:pb-20 border-t border-[#e4e3de] flex flex-col gap-8 md:gap-6">
                        <SectionHeader number="02" label="The Challenge">
                            <Heading>Explaining a complex product to senior buyers, fast</Heading>
                        </SectionHeader>
                        <div className="flex flex-col gap-5 max-w-2xl">
                            <Body>
                                Superatom sells to senior leaders at large industrial companies. The site had to
                                explain a technical product clearly and make it obvious that this is decision
                                intelligence, not another dashboard or BI tool.
                            </Body>
                            <Body>
                                The first pages were needed within three weeks, so the brand and the website had to
                                be developed in parallel rather than one after the other.
                            </Body>
                        </div>
                        <div className="flex flex-col gap-3">
                            <p className="font-grotesk uppercase text-[#6b6962] text-[11px] tracking-[0.15em]">Who the site speaks to</p>
                            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                {audience.map((a) => (
                                    <li key={a} className="flex items-center gap-2.5 rounded-xl border border-[#e4e3de] bg-white p-4">
                                        <span className="w-1.5 h-1.5 rounded-full bg-superatom-purple shrink-0" />
                                        <p className="font-grotesk text-[#1a1916] text-sm leading-snug">{a}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>

                    {/* 03 — Brand */}
                    <section id="brand" className="pt-14 pb-14 md:pb-20 border-t border-[#e4e3de] flex flex-col gap-8 md:gap-6">
                        <SectionHeader number="03" label="Brand Identity">
                            <Heading>A full rebrand built on one idea</Heading>
                        </SectionHeader>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            {brandDecisions.map((d) => (
                                <div key={d.title} className="bg-white rounded-xl border border-[#e4e3de] p-6 flex flex-col gap-3">
                                    <p className="font-wilkysta text-[#1a1916] text-xl !leading-tight">{d.title}</p>
                                    <p className="font-grotesk text-[#6b6962] text-sm leading-relaxed">{d.body}</p>
                                </div>
                            ))}
                        </div>
                        <motion.div {...fadeUp} className="flex flex-col gap-3">
                            <ZoomImage src={aboutImage} alt="Superatom AI About page telling the brand story" className="rounded-xl w-full" />
                            <p className="font-grotesk text-[#6b6962] text-xs">The brand story carried into the About page</p>
                        </motion.div>
                    </section>

                    {/* 04 — Website */}
                    <section id="website" className="pt-14 pb-14 md:pb-20 border-t border-[#e4e3de] flex flex-col gap-10">
                        <div className="flex flex-col gap-8 md:gap-6">
                            <SectionHeader number="04" label="Website">
                                <Heading>Designed and built in React</Heading>
                            </SectionHeader>
                            <div className="flex flex-col gap-5 max-w-2xl">
                                <Body>
                                    I designed the site and built it myself with React, TypeScript and Tailwind CSS.
                                    Brand foundations came first, then the core pages, then the solution pages.
                                </Body>
                                <Body>
                                    To meet the deadline, we agreed to launch with static graphics and add animated
                                    versions in a later phase.
                                </Body>
                            </div>
                            <ul className="flex flex-wrap gap-2">
                                {pageOrder.map((p, i) => (
                                    <li key={p} className="flex items-center gap-2">
                                        <span className="font-grotesk uppercase text-superatom-purple text-xs tracking-[0.12em]">{p}</span>
                                        {i < pageOrder.length - 1 && <span className="text-[#6b6962]">→</span>}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <motion.div {...fadeUp} className="flex flex-col gap-3">
                            <ZoomImage src={platformImage} alt="Superatom AI homepage section explaining the platform" className="rounded-xl w-full" />
                            <p className="font-grotesk text-[#6b6962] text-xs">Homepage: positioning the product beyond BI tools</p>
                        </motion.div>
                        <motion.div {...fadeUp} className="flex flex-col gap-3">
                            <ZoomImage src={featuresImage} alt="Superatom AI homepage feature cards" className="rounded-xl w-full" />
                            <p className="font-grotesk text-[#6b6962] text-xs">Homepage: how the platform works</p>
                        </motion.div>
                        <motion.div {...fadeUp} className="flex flex-col gap-3">
                            <ZoomImage src={inventoryImage} alt="Superatom AI Inventory Intelligence solution page" className="rounded-xl w-full" />
                            <p className="font-grotesk text-[#6b6962] text-xs">Solution page: Inventory Intelligence</p>
                        </motion.div>
                    </section>

                    {/* 05 — Status */}
                    <section id="status" className="pt-14 pb-10 border-t border-[#e4e3de] flex flex-col gap-6">
                        <SectionHeader number="05" label="Where It Stands">
                            <Heading>Work in progress</Heading>
                        </SectionHeader>
                        <div className="flex flex-col gap-5 max-w-2xl">
                            <Body>
                                The brand foundations and the main website pages are designed and built. The
                                remaining solution pages and the animated graphics are next. I&rsquo;ll update this case
                                study once the site is live.
                            </Body>
                        </div>

                    </section>
                </main>
            </div>
            <NextProject currentSlug="superatom" />
        </div>
    );
};

export default Superatom;
