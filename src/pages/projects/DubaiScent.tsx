import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import NextProject from '../../components/NextProject';
import ZoomImage from '../../components/project/ZoomImage';
import { fadeUp, Eyebrow, Heading, Body, SectionHeader } from '../../components/project/CaseStudyTypography';
import usePageMeta from '../../components/usePageMeta';
import heroImage from '../../assets/Projects/DubaiScent/Hero.webp';
import brandsImage from '../../assets/Projects/DubaiScent/Brands.webp';
import seasonsImage from '../../assets/Projects/DubaiScent/Seasons.webp';
import collectionImage from '../../assets/Projects/DubaiScent/Collection.webp';

const LIVE_URL = 'https://www.dubai-scent.com/';

/* ---------- data ---------- */

const heroMeta = [
    { label: 'Role', value: 'Shopify Store Designer & Builder' },
    { label: 'Timeline', value: 'Mar – Apr 2026 (build), ongoing support' },
    { label: 'Scope', value: 'Store setup • Navigation & IA • Product catalogue • Store management' },
    { label: 'Platform', value: 'Shopify' },
    { label: 'Industry', value: 'E-commerce • Fragrance' },
];

const tocSections = [
    { id: 'overview', label: '01', title: 'Overview' },
    { id: 'discovery', label: '02', title: 'Product Discovery' },
    { id: 'catalogue', label: '03', title: 'Building the Catalogue' },
    { id: 'ongoing', label: '04', title: 'Ongoing Support' },
];

const browsePaths = [
    { title: 'By brand', body: 'Shoppers who already know what they like can go straight to Lattafa, Afnan, Rasasi and other brands.' },
    { title: 'By who it’s for', body: 'Separate entry points for women’s and men’s fragrances.' },
    { title: 'By season', body: 'Spring, summer, fall and winter collections help new shoppers pick a scent by mood.' },
];

/* ---------- page ---------- */

const DubaiScent = () => {
    const [activeId, setActiveId] = useState(tocSections[0].id);

    usePageMeta(
        'Dubai Scent: Shopify Store | Oendrila Roy',
        'Design and build of the Dubai Scent Shopify store, an online shop for authentic Arabian fragrances with 80+ products.'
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
                <Eyebrow>Shopify Store · Dubai Scent · 2026</Eyebrow>
                <Heading level={1} className="md:!leading-[80px]">
                    An online fragrance store, <br className="hidden md:block" /> designed and built on Shopify
                </Heading>
            </section>

            <motion.div {...fadeUp} className="w-full mt-10 md:mt-14">
                <img src={heroImage} alt="Dubai Scent Shopify store homepage on desktop and mobile" className="w-full h-fit object-cover" />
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
                                    className={`group flex items-baseline gap-3 font-grotesk text-sm transition-colors ${activeId === s.id ? 'text-dubai-ink' : 'text-[#5f5f5f] hover:text-dubai-ink'}`}
                                >
                                    <span className={`text-xs transition-colors ${activeId === s.id ? 'text-dubai-ink' : 'text-[#6b6962] group-hover:text-dubai-ink'}`}>{s.label}</span>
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
                        <a href={LIVE_URL} target="_blank" rel="noopener noreferrer" className="font-grotesk text-xs text-dubai-ink hover:underline underline-offset-4 w-fit">
                            View Live ↗
                        </a>
                    </div>
                </aside>

                <main className="flex flex-col">
                    {/* 01 — Overview */}
                    <section id="overview" className="pt-14 pb-14 md:pb-20 flex flex-col gap-8 md:gap-6">
                        <SectionHeader number="01" label="Overview" />
                        <div className="flex flex-col gap-5 max-w-2xl">
                            <Body>
                                Dubai Scent sells authentic Arabian perfumes, imported from Dubai, to customers in the
                                United States.
                            </Body>
                            <Body>
                                I designed and launched their Shopify store with 80+ products, and I continue to
                                manage the store and handle web updates.
                            </Body>
                        </div>
                        <div className="flex flex-col gap-3 pt-2">
                            <p className="font-grotesk uppercase text-[#6b6962] text-[11px] tracking-[0.15em]">My Scope</p>
                            <p className="font-grotesk text-[#1a1916] text-sm leading-relaxed">
                                Store design &amp; setup · Navigation &amp; information architecture · Product catalogue · Store management
                            </p>
                        </div>
                    </section>

                    {/* 02 — Discovery */}
                    <section id="discovery" className="pt-14 pb-14 md:pb-20 border-t border-[#e4e3de] flex flex-col gap-8 md:gap-6">
                        <SectionHeader number="02" label="Product Discovery">
                            <Heading>Helping shoppers find the right scent</Heading>
                        </SectionHeader>
                        <div className="max-w-2xl">
                            <Body>
                                You can&rsquo;t smell a perfume online, so the store needed clear ways to browse. I
                                organised the catalogue around the questions shoppers actually ask.
                            </Body>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            {browsePaths.map((b) => (
                                <div key={b.title} className="bg-white rounded-xl border border-[#e4e3de] p-6 flex flex-col gap-3">
                                    <p className="font-wilkysta text-[#1a1916] text-xl !leading-tight">{b.title}</p>
                                    <p className="font-grotesk text-[#6b6962] text-sm leading-relaxed">{b.body}</p>
                                </div>
                            ))}
                        </div>
                        <motion.div {...fadeUp} className="flex flex-col gap-3">
                            <ZoomImage src={brandsImage} alt="Dubai Scent homepage showing brand collections and featured products" className="rounded-xl w-full" />
                            <p className="font-grotesk text-[#6b6962] text-xs">Brand collections and featured products</p>
                        </motion.div>
                        <motion.div {...fadeUp} className="flex flex-col gap-3">
                            <ZoomImage src={seasonsImage} alt="Dubai Scent homepage showing trust points and seasonal collections" className="rounded-xl w-full" />
                            <p className="font-grotesk text-[#6b6962] text-xs">Trust points and shopping by season</p>
                        </motion.div>
                    </section>

                    {/* 03 — Catalogue */}
                    <section id="catalogue" className="pt-14 pb-14 md:pb-20 border-t border-[#e4e3de] flex flex-col gap-8 md:gap-6">
                        <SectionHeader number="03" label="Building the Catalogue">
                            <Heading>80+ products, set up efficiently</Heading>
                        </SectionHeader>
                        <div className="max-w-2xl">
                            <Body>
                                Adding a large catalogue one product at a time would have been slow. I used
                                AI-assisted workflows to prepare product data and speed up bulk uploads.
                            </Body>
                        </div>
                        <motion.div {...fadeUp} className="flex flex-col gap-3">
                            <ZoomImage src={collectionImage} alt="Dubai Scent product listing page with filters" className="rounded-xl w-full" />
                            <p className="font-grotesk text-[#6b6962] text-xs">Product listing with filters and sorting</p>
                        </motion.div>
                    </section>

                    {/* 04 — Ongoing */}
                    <section id="ongoing" className="pt-14 pb-10 border-t border-[#e4e3de] flex flex-col gap-6">
                        <SectionHeader number="04" label="Ongoing Support">
                            <Heading>From launch to day-to-day running</Heading>
                        </SectionHeader>
                        <div className="max-w-2xl">
                            <Body>
                                After launch I stayed on to manage the store: product updates, site changes and
                                general web support.
                            </Body>
                        </div>
                        <a href={LIVE_URL} target="_blank" rel="noopener noreferrer" className="font-grotesk text-sm text-dubai-ink hover:underline underline-offset-4 w-fit">
                            Visit the store ↗
                        </a>
                    </section>
                </main>
            </div>
            <NextProject currentSlug="dubai-scent" />
        </div>
    );
};

export default DubaiScent;
