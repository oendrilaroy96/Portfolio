import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import NextProject from '../../components/NextProject';
import ZoomImage from '../../components/project/ZoomImage';
import { fadeUp, Eyebrow, Heading, Body, SectionHeader, SubHeader } from '../../components/project/CaseStudyTypography';
import coverImage from '../../assets/Projects/TAFTAMPA/Cover.webp';
import homepageImage from '../../assets/Projects/TAFTAMPA/Hero.webp';
import informationArchitectureImage from '../../assets/Projects/TAFTAMPA/IA.webp';
import cmsImage from '../../assets/Projects/TAFTAMPA/CMS.webp';
import usePageMeta from '../../components/usePageMeta';

/* ---------- page-specific bits ---------- */

// Stand-in for artwork that isn't in the repo yet. Swap the whole element for an
// <img> when the real asset lands — the caption below it is what it should show.
const ImagePlaceholder = ({ caption }: { caption: string }) => (
    <motion.div {...fadeUp} className="flex flex-col gap-3">
        <div
            className="rounded-xl border border-dashed border-[#c9c7bd] bg-[#faf9f7] flex items-center justify-center"
            style={{ aspectRatio: '16 / 9' }}
        >
            <p className="font-grotesk uppercase text-[#6b6962] text-[11px] tracking-[0.15em]">Image</p>
        </div>
        <p className="font-grotesk text-[#6b6962] text-xs">{caption}</p>
    </motion.div>
);

// A short process arrow-chain, e.g. "Structure → Design → Build → Refine".
const ArrowChain = ({ steps }: { steps: string[] }) => (
    <motion.div {...fadeUp} className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {steps.map((s, i) => (
            <span key={s} className="flex items-center gap-2">
                <span className="font-grotesk uppercase text-taftampa-ink text-xs tracking-[0.12em]">{s}</span>
                {i < steps.length - 1 && <span className="text-[#6b6962]">→</span>}
            </span>
        ))}
    </motion.div>
);

/* ---------- data ---------- */

const heroMeta = [
    { label: 'Role', value: 'UI/UX Designer' },
    { label: 'Duration', value: '3 Months' },
    { label: 'Team', value: 'UI/UX Designer + Backend Developer' },
    { label: 'Scope', value: 'Website & CMS' },
    { label: 'Platform', value: 'Brokenatom No-Code Platform' },
    { label: 'Client', value: 'Telugu Association of Florida' },
    { label: 'Industry', value: 'Cultural Non-profit' },
];

const tocSections = [
    { id: 'overview', label: '01', title: 'Overview' },
    { id: 'challenge', label: '02', title: 'The Challenge' },
    { id: 'structure', label: '03', title: 'Structuring the Experience' },
    { id: 'design', label: '04', title: 'Designing the Website & CMS' },
    { id: 'brokenatom', label: '05', title: 'Building with Brokenatom' },
    { id: 'outcome', label: '06', title: 'Outcome & Reflection' },
];

const goals = ['Modern', 'Consistent', 'Easy to navigate', 'Easy to update'];

const contentAreas = ['Events', 'Membership', 'Committee', 'Sponsors', 'Media', 'Organisation'];

const memberNeeds = [
    'Upcoming events',
    'Membership information',
    'Committee members',
    'Sponsors',
    'Media and community updates',
];

const cmsModels = [
    { title: 'Events', body: 'Create and update community events.' },
    { title: 'Committee Members', body: 'Manage current members, roles and positions.' },
    { title: 'Sponsors', body: 'Add and organise sponsor information.' },
    { title: 'Media', body: 'Upload images and community content.' },
    { title: 'Membership', body: 'Maintain membership-related information.' },
];

const consistencyPatterns = ['Navigation', 'Typography', 'Cards', 'Content sections', 'Imagery'];

const whatChanged = [
    { before: 'Outdated interface', after: 'More modern and consistent experience' },
    { before: 'Unstructured content', after: 'Clearer information hierarchy' },
    { before: 'Difficult website updates', after: 'CMS-managed content' },
    { before: 'Developer-dependent changes', after: 'Easier ongoing content management' },
];

/* ---------- page ---------- */

const Taftampa = () => {
    usePageMeta('TAFTAMPA: Website & CMS | Oendrila Roy', 'Website and CMS redesign for the Telugu Association of Florida, designed and built on a no-code platform.');
    const [activeId, setActiveId] = useState(tocSections[0].id);

    // Scroll-spy: the active entry is the last section whose top has passed an
    // activation line a third of the way down the viewport. Reading top-down and
    // keeping the last match handles both ends — above section 01 nothing has
    // passed, so the first stays lit; at the page foot the last one holds.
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
                <Eyebrow>UI/UX Designer · Brokenatom · 3 months</Eyebrow>
                <Heading level={1} className="md:!leading-[80px]">
                    Modernising TAFTampa's <br /> Digital Experience
                </Heading>
            </section>

            {/* Full-bleed hero banner */}
            <motion.div {...fadeUp} className="w-full mt-10 md:mt-14">
                <img
                    src={homepageImage}
                    alt="Telugu Association of Florida — redesigned website homepage"
                    className="w-full h-fit object-cover"
                />
            </motion.div>

            {/* Sidebar + content */}
            <div className="max-w-7xl mx-auto px-6 xs:px-4 md:px-12 xl:px-24 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-12 xl:gap-20">
                {/* Sidebar */}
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
                                    className={`group flex items-baseline gap-3 font-grotesk text-sm transition-colors ${activeId === s.id ? 'text-taftampa-ink' : 'text-[#5f5f5f] hover:text-taftampa-ink'}`}
                                >
                                    <span className={`text-xs transition-colors ${activeId === s.id ? 'text-taftampa-ink' : 'text-[#6b6962] group-hover:text-taftampa-ink'}`}>{s.label}</span>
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
                        <a
                            href="https://taftampa.com/home"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-grotesk text-xs text-taftampa-ink hover:underline underline-offset-4 w-fit"
                        >
                            View Live ↗
                        </a>
                    </div>
                </aside>

                {/* Main content */}
                <main className="flex flex-col">
                    {/* 01 — Overview */}
                    <section id="overview" className="pt-14 md:pt-14 pb-14 md:pb-20 flex flex-col gap-8 md:gap-6">
                        <SectionHeader number="01" label="Overview" />
                        <div className="flex flex-col gap-5 max-w-2xl">
                            <Body>
                                The Telugu Association of Florida is a cultural organisation serving the
                                Telugu community in the Tampa Bay area.
                            </Body>
                            <Body>
                                Their existing website was visually dated, inconsistent and difficult to
                                update. I redesigned the experience from scratch and built the website and
                                CMS using Brokenatom's no-code platform.
                            </Body>
                        </div>
                        <div className="flex flex-col gap-3 pt-2">
                            <p className="font-grotesk uppercase text-[#6b6962] text-[11px] tracking-[0.15em]">My Scope</p>
                            <p className="font-grotesk text-[#1a1916] text-sm leading-relaxed">
                                UX &amp; information architecture · UI design · CMS design · No-code implementation
                            </p>
                        </div>
                    </section>

                    {/* 02 — The Challenge */}
                    <section id="challenge" className="pt-14 md:pt-14 pb-14 md:pb-20 border-t border-[#e4e3de] flex flex-col gap-8 md:gap-6">
                        <SectionHeader number="02" label="The Challenge">
                            <Heading>
                                The website needed more than a visual refresh
                            </Heading>
                        </SectionHeader>
                        <div className="flex flex-col gap-5 max-w-2xl">
                            <Body>
                                The existing website had become outdated and difficult to maintain.
                            </Body>
                            <Body>
                                There was no CMS, so updating frequently changing content such as events,
                                committee members, sponsors and media required more effort than necessary.
                            </Body>
                            <Body>The goal was to create a website that was:</Body>
                        </div>
                        <ul className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {goals.map((g) => (
                                <li key={g} className="flex items-center gap-2.5 rounded-xl border border-[#e4e3de] bg-white p-4">
                                    <span className="w-1.5 h-1.5 rounded-full bg-taftampa-accent shrink-0" />
                                    <p className="font-grotesk text-[#1a1916] text-sm leading-snug">{g}</p>
                                </li>
                            ))}
                        </ul>
                    </section>

                    {/* 03 — Structuring the Experience */}
                    <section id="structure" className="pt-14 md:pt-14 pb-14 md:pb-20 border-t border-[#e4e3de] flex flex-col gap-14 md:gap-16">
                        <div className="flex flex-col gap-8 md:gap-6">
                            <SectionHeader number="03" label="Structuring the Experience">
                                <Heading>
                                    The old website was replaced rather than gradually redesigned
                                </Heading>
                            </SectionHeader>
                            <div className="max-w-2xl">
                                <Body>I reorganised the experience around the information the community needed most:</Body>
                            </div>
                            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                {contentAreas.map((a) => (
                                    <li key={a} className="flex items-center gap-2.5 rounded-xl border border-[#e4e3de] bg-white p-4">
                                        <span className="w-1.5 h-1.5 rounded-full bg-taftampa-accent shrink-0" />
                                        <p className="font-grotesk text-[#1a1916] text-sm leading-snug">{a}</p>
                                    </li>
                                ))}
                            </ul>
                            <div className="max-w-2xl">
                                <Body>
                                    This created a clearer structure for visitors while also helping define
                                    what needed to be manageable through the CMS.
                                </Body>
                            </div>
                            <motion.div {...fadeUp} className="flex flex-col gap-3">
                                <ZoomImage
                                    src={informationArchitectureImage}
                                    alt="Information architecture — website navigation and main content areas"
                                    className="rounded-xl border border-[#e4e3de] w-full bg-[#f3f2ef]"
                                />
                                <p className="font-grotesk text-[#6b6962] text-xs">Information architecture / navigation</p>
                            </motion.div>
                        </div>

                        <div className="flex flex-col gap-6">
                            <SubHeader label="Two Sides of the Same System" accentClassName="text-taftampa-ink" />
                            <div className="max-w-2xl">
                                <Body>The project also had two different users with different needs.</Body>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="flex flex-col gap-4 rounded-xl border border-[#e4e3de] bg-white p-6">
                                    <p className="font-grotesk uppercase text-[#6b6962] text-[11px] tracking-[0.15em]">Community Members</p>
                                    <p className="font-grotesk text-[#2e2c28] text-sm leading-relaxed">
                                        Visitors needed an easier way to discover:
                                    </p>
                                    <ul className="flex flex-col gap-2">
                                        {memberNeeds.map((n) => (
                                            <li key={n} className="font-grotesk text-[#1a1916] text-sm flex gap-2.5">
                                                <span className="text-taftampa-ink shrink-0">—</span>{n}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="flex flex-col gap-4 rounded-xl border border-[#e4e3de] bg-white p-6">
                                    <p className="font-grotesk uppercase text-[#6b6962] text-[11px] tracking-[0.15em]">Administrators</p>
                                    <p className="font-grotesk text-[#2e2c28] text-sm leading-relaxed">
                                        The organisation needed a simple way to keep this information current
                                        without manually editing website pages.
                                    </p>
                                </div>
                            </div>
                            <ArrowChain steps={['CMS', 'Website']} />
                            <div className="max-w-2xl">
                                <Body>
                                    I designed both experiences as parts of the same system rather than
                                    treating the website and CMS separately.
                                </Body>
                            </div>
                        </div>
                    </section>

                    {/* 04 — Designing the Website & CMS */}
                    <section id="design" className="pt-14 md:pt-14 pb-14 md:pb-20 border-t border-[#e4e3de] flex flex-col gap-16 md:gap-20">
                        <div className="flex flex-col gap-8 md:gap-6">
                            <SectionHeader number="04" label="Designing the Website & CMS">
                                <Heading>
                                    Turning website content into manageable data
                                </Heading>
                            </SectionHeader>
                            <div className="max-w-2xl">
                                <Body>
                                    Frequently changing information was structured into content types that
                                    administrators could manage through the CMS.
                                </Body>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
                                {cmsModels.map((m, i) => (
                                    <div
                                        key={m.title}
                                        className={`bg-white rounded-xl border border-[#e4e3de] p-6 flex flex-col gap-2 ${i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}`}
                                    >
                                        <p className="font-wilkysta text-[#1a1916] text-xl !leading-tight">{m.title}</p>
                                        <p className="font-grotesk text-[#6b6962] text-sm leading-relaxed">{m.body}</p>
                                    </div>
                                ))}
                            </div>
                            <motion.div {...fadeUp} className="flex flex-col gap-3">
                                <ZoomImage
                                    src={cmsImage}
                                    alt="Brokenatom CMS — admin interface for events, members, sponsors, and media"
                                    className="rounded-xl border border-[#e4e3de] w-full bg-[#f3f2ef]"
                                />
                                <p className="font-grotesk text-[#6b6962] text-xs">CMS screens</p>
                            </motion.div>
                            <ImagePlaceholder caption="Website + CMS side by side — one CMS screen beside the corresponding public-facing website screen." />
                        </div>

                        <div className="flex flex-col gap-6">
                            <SubHeader label="A Consistent Visual Language" accentClassName="text-taftampa-ink" />
                            <div className="max-w-2xl">
                                <Body>The redesign introduced reusable visual patterns across:</Body>
                            </div>
                            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                {consistencyPatterns.map((p) => (
                                    <li key={p} className="flex items-center gap-2.5 rounded-xl border border-[#e4e3de] bg-white p-4">
                                        <span className="w-1.5 h-1.5 rounded-full bg-taftampa-accent shrink-0" />
                                        <p className="font-grotesk text-[#1a1916] text-sm leading-snug">{p}</p>
                                    </li>
                                ))}
                            </ul>
                            <div className="max-w-2xl">
                                <Body>
                                    This helped different parts of the website feel like one connected
                                    experience while also making implementation more consistent within the
                                    no-code platform.
                                </Body>
                            </div>
                            <ImagePlaceholder caption="UI screens / design system — 2–3 website screens showing the repeated visual language across different pages." />
                        </div>
                    </section>

                    {/* 05 — Building with Brokenatom */}
                    <section id="brokenatom" className="pt-14 md:pt-14 pb-14 md:pb-20 border-t border-[#e4e3de] flex flex-col gap-16 md:gap-20">
                        <div className="flex flex-col gap-8 md:gap-6">
                            <SectionHeader number="05" label="Building with Brokenatom">
                                <Heading>
                                    Designing and building in the same environment
                                </Heading>
                            </SectionHeader>
                            <div className="flex flex-col gap-5 max-w-2xl">
                                <Body>
                                    The website and CMS were designed and implemented directly within a no-code environment. My role covered UX, UI and no-code implementation, with backend development handled collaboratively.
                                </Body>
                            </div>
                            <ArrowChain steps={['Structure', 'Design', 'Build', 'Refine']} />
                            <ImagePlaceholder caption="Brokenatom project workspace — the TAF Tampa project inside Brokenatom." />
                        </div>

                        <div className="flex flex-col gap-6">
                            <SubHeader label="Working with Models" accentClassName="text-taftampa-ink" />
                            <div className="max-w-2xl">
                                <Body>
                                    Brokenatom used models and properties to structure dynamic content. This
                                    allowed information such as events, members, sponsors and media to be
                                    managed separately and then displayed across the website — instead of
                                    hard-coding every update into a page, the content could be maintained
                                    through structured entries.
                                </Body>
                            </div>
                            <ImagePlaceholder caption="Brokenatom models screen — how models and properties were created." />
                        </div>
                    </section>

                    {/* 06 — Outcome & Reflection */}
                    <section id="outcome" className="pt-14 md:pt-14 pb-10 border-t border-[#e4e3de] flex flex-col gap-8 md:gap-6">
                        <SectionHeader number="06" label="Outcome & Reflection">
                            <Heading>
                                A more structured digital presence
                            </Heading>
                        </SectionHeader>
                        <div className="max-w-2xl">
                            <Body>
                                The redesign gave TAF a more structured digital presence while making
                                regularly changing content easier to manage.
                            </Body>
                        </div>

                        <div className="flex flex-col gap-3">
                            <p className="font-grotesk uppercase text-[#6b6962] text-[11px] tracking-[0.15em]">What Changed</p>
                            <div className="flex flex-col gap-3">
                                {whatChanged.map((c) => (
                                    <div key={c.before} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 rounded-xl border border-[#e4e3de] bg-white p-5">
                                        <p className="font-grotesk text-[#6b6962] text-sm sm:w-1/2">{c.before}</p>
                                        <span className="text-taftampa-ink shrink-0">→</span>
                                        <p className="font-grotesk text-[#1a1916] text-sm font-medium sm:w-1/2">{c.after}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-col gap-6 pt-4">
                            <motion.div {...fadeUp} className="flex flex-col gap-3">
                                <ZoomImage
                                    src={homepageImage}
                                    alt="Telugu Association of Florida — final website homepage"
                                    className="rounded-xl border border-[#e4e3de] w-full"
                                />
                                <div className="flex justify-between items-center gap-3">
                                    <p className="font-grotesk text-[#6b6962] text-xs">Final website — homepage</p>
                                    <a
                                        href="https://taftampa.com/home"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-grotesk text-xs text-taftampa-ink hover:underline underline-offset-4 shrink-0"
                                    >
                                        View Live ↗
                                    </a>
                                </div>
                            </motion.div>
                            <motion.div {...fadeUp} className="flex flex-col gap-3">
                                <ZoomImage
                                    src={coverImage}
                                    alt="Telugu Association of Florida — desktop and mobile views"
                                    className="rounded-xl border border-[#e4e3de] w-full bg-[#f3f2ef]"
                                />
                                <p className="font-grotesk text-[#6b6962] text-xs">Desktop and mobile views</p>
                            </motion.div>
                        </div>

                        <div className="flex flex-col gap-5 max-w-2xl pt-6 border-t border-[#e4e3de]">
                            <SubHeader label="Reflection" accentClassName="text-taftampa-ink" />
                            <Body>
                                This was one of my earlier UI/UX projects and one of the first that made me
                                think beyond individual screens. Designing both the public website and the
                                CMS helped me understand that a good digital experience is not only about how
                                users consume information, but also about how easily that information can be
                                maintained over time.
                            </Body>
                            <Body>
                                If I approached the project today, I would spend more time validating the
                                information architecture and CMS workflows with administrators before
                                implementation.
                            </Body>
                        </div>
                    </section>
                </main>
            </div>
            <NextProject currentSlug="taftampa" />
        </div>
    );
};

export default Taftampa;
