import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import NextProject from '../../components/NextProject';
import ZoomImage from '../../components/project/ZoomImage';
import { fadeUp, Eyebrow, Heading, Body, SectionHeader, SubHeader } from '../../components/project/CaseStudyTypography';
import heroImage from '../../assets/Projects/PHCompass/Hero.webp';
import valuePropImage from '../../assets/Projects/PHCompass/InitialFlow.webp';
import solution1Image from '../../assets/Projects/PHCompass/Solution1.webp';
import solution2Image from '../../assets/Projects/PHCompass/Solution2.webp';
import solution3Image from '../../assets/Projects/PHCompass/Solution3.webp';
import RDImage from '../../assets/Projects/PHCompass/R&D.webp';
import usePageMeta from '../../components/usePageMeta';
// import checklistImage from '../../assets/Projects/PHCompass/screens/requirements-checklist.jpg';

/* ---------- shared bits (mirrors Mindlabs.tsx design system) ---------- */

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

/* ---------- data ---------- */

const heroMeta = [

    // { label: 'Product', value: 'Companion app for a Bluetooth urine pH meter' },
    { label: 'Role', value: 'Product Designer' },
    { label: 'Project stage', value: '0→1 · Early Product Concept' },
    { label: 'Timeline', value: 'Feb – Apr 2025' },
    {
        label: 'Scope',
        value: 'Research synthesis · Product definition · UX flows · Interaction design · UI Design',
    },
    {
        label: 'Deliverable',
        value: 'Core mobile experience from onboarding and device connection to tracking and reporting',
    },
    { label: 'Client', value: 'Research Care Pty Ltd · Australia' },
];

const tocSections = [
    { id: 'overview', label: '01', title: 'Overview' },
    { id: 'challenge', label: '02', title: 'Challenge' },
    { id: 'research', label: '03', title: 'Research & Discovery' },
    { id: 'solution', label: '04', title: 'The Solution' },
    { id: 'outcomes', label: '05', title: 'Outcomes' },
];

const problemPoints = [
    {
        number: '01',
        title: 'The mobile product had to be defined',
        body: 'There was no agreed core journey, feature structure or reporting flow for the companion app.',
    },
    {
        number: '02',
        title: 'The meter was being developed in parallel',
        body: 'Pairing, device codes, syncing and connection recovery had to be designed while hardware behaviour was still evolving.',
    },
    {
        number: '03',
        title: 'Context-dependent readings',
        body: 'Readings can vary with diet, medication and health context, so the experience needed to add context without making diagnostic claims.',
    },
    {
        number: '04',
        title: 'Privacy and regulatory boundaries',
        body: 'Sensitive health data and medical-device considerations shaped consent, data handling, intended purpose and product language from the start.',
    },
];

const researchAreas = [
    {
        number: '01',
        title: 'The core journey became clearer',
        description: 'Adjacent health products helped identify the recurring tasks that mattered most across the experience: setup, device connection, tracking and reporting.',
        decision: 'Structure the core experience around onboarding, connection, tracking and reporting.',
        evidence: 'Adjacent-product review + founder discussions',
    },
    {
        number: '02',
        title: 'Readings needed context',
        description: 'Clinical literature showed that urine pH can vary with factors such as diet, medication and health context. This raised questions about relying on one fixed target for every user.',
        decision: 'Support configurable reference ranges and present readings in context over time.',
        evidence: 'Clinical literature + adjacent health products',
    },
    {
        number: '03',
        title: 'Connection states needed to be explicit',
        description: 'BLE research and connected-device reviews showed that the experience needed to account for searching, pairing, connection and fallback states rather than only the successful path.',
        decision: 'Define device discovery, device found, connected and manual-entry or retry states as part of the core flow.',
        evidence: 'BLE documentation + connected-device review + engineering input',
    },
    {
        number: '04',
        title: 'Privacy and intended purpose affected the experience',
        description: 'Australian privacy guidance made consent and health-data handling important considerations from onboarding onward. Medical-device research also showed that intended purpose and product claims influence how health information should be framed.',
        decision: 'Bring consent into onboarding, collect only the health information needed for the experience and keep interface claims aligned with the product’s intended purpose.',
        evidence: 'Australian privacy guidance + medical-device research',
    },
];

// const experienceStrategy = [
//     {
//         number: '01',
//         title: 'Personalised Interpretation',
//         body: 'Every reading is interpreted against the user’s own health context rather than a universal target.',
//     },
//     {
//         number: '02',
//         title: 'Progressive Disclosure',
//         body: 'Health information, permissions, and onboarding are introduced gradually to reduce cognitive load and build trust.',
//     },
//     {
//         number: '03',
//         title: 'Trends Over Measurements',
//         body: 'The experience prioritises long-term patterns over isolated readings, helping users understand progress instead of reacting to individual results.',
//     },
//     {
//         number: '04',
//         title: 'Designed for Shared Care',
//         body: 'Reports, summaries, and language are designed to support conversations between users and clinicians rather than replace clinical judgement.',
//     },
// ];

// Real assets land here as they're delivered — any workflow number without
// an entry still falls back to ImagePlaceholder.
const solutionImages: Record<string, string> = {
    '01': solution1Image,
    '02': solution2Image,
    '03': solution3Image,
};

const solutionWorkflows = [
    {
        number: '01',
        title: 'Getting Started',
        description: 'The first experience establishes trust before collecting data. Instead of asking users to complete a generic setup, onboarding introduces the product, captures the health context needed to personalise future readings, requests consent, and guides Bluetooth pairing in a clear, step-by-step flow.',
        whyItMatters: [
            'Establishes a personalised baseline',
            'Builds trust before collecting sensitive information',
            'Reduces uncertainty during device setup',
        ],
        imageCaption: 'Storyboard: Welcome → Consent → Health Context → Pairing → Connected → Insights → Report',
    },
    {
        number: '02',
        title: 'Tracking Meaningful Progress',
        description: 'The dashboard transforms individual pH readings into a personalised health timeline. Rather than focusing on today’s value alone, the experience helps users recognise trends, compare historical readings, and understand whether they’re moving within their own target range.',
        whyItMatters: [
            'Personalised interpretation instead of universal thresholds',
            'Trends over isolated measurements',
            'Clear visual hierarchy for quick understanding',
        ],
        imageCaption: 'Personal range settings — alarm threshold slider and below / in / above range classification',
    },
    {
        number: '03',
        title: 'Supporting Clinical Conversations',
        description: 'The final workflow turns collected data into something that can be shared with healthcare professionals. Reports summarise readings over time, making it easier to review progress without relying on memory or handwritten notes.',
        whyItMatters: [
            'Structured summaries over raw data',
            'Designed to support clinician conversations',
            'Makes long-term progress easier to review',
        ],
        imageCaption: 'Connection flow: pair, search, meter found, connected — plus the recovery path for disconnect and reconnect',
    },
];

const outcomeHighlights = [
    { label: 'Defined', body: 'Established the core product flow, information architecture, and key user journeys.' },
    { label: 'Build-ready', body: 'Designed the experience from onboarding and device pairing through insights, range settings, and reporting.' },
    { label: 'Still in use', body: 'The interface required very little iteration and continues to be used today.' },
];

/* ---------- page ---------- */

const PHCompass = () => {
    usePageMeta('pH Compass: 0→1 Health App | Oendrila Roy', 'Product design case study: defining the companion mobile app for a Bluetooth urine pH meter, from research to onboarding, device pairing, tracking and reports.');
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
                <Eyebrow>pH Compass · 0→1 Product Design · Feb – Apr 2025</Eyebrow>
                <Heading level={1} className="md:!leading-[80px]">
                    Designing the First Experience <br /> for a Connected Health Product
                </Heading>
            </section>

            {/* Full-bleed hero banner */}
            <motion.div {...fadeUp} className="w-full mt-10 md:mt-14">
                <img
                    src={heroImage}
                    alt="pH Compass — Insights home, consent screen, and Report screens"
                    className="w-full h-fit object-cover"
                />
            </motion.div>
            {/* Sidebar + content */}
            <div className="max-w-7xl mx-auto px-6 xs:px-4 md:px-12 xl:px-24 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-12 xl:gap-20">
                {/* Sidebar */}
                <aside className="flex flex-col gap-10 pt-8 md:pt-20 pb-6 md:pb-10 lg:sticky lg:top-0 lg:self-start lg:h-fit">
                    <div className="hidden md:flex flex-col gap-3">
                        <p className="font-grotesk uppercase text-[#6b6962] text-[11px] tracking-[0.15em]">Contents</p>
                        <nav className="flex flex-col gap-2.5">
                            {tocSections.map((s) => (
                                <a
                                    key={s.id}
                                    href={`#${s.id}`}
                                    onClick={(e) => scrollToSection(e, s.id)}
                                    aria-current={activeId === s.id ? 'true' : undefined}
                                    className={`group flex items-baseline gap-3 font-grotesk text-sm transition-colors ${activeId === s.id ? 'text-phcompass-ink' : 'text-[#5f5f5f] hover:text-phcompass-ink'}`}
                                >
                                    <span className={`text-xs transition-colors ${activeId === s.id ? 'text-phcompass-ink' : 'text-[#6b6962] group-hover:text-phcompass-ink'}`}>{s.label}</span>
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

                {/* Main content */}
                <main className="flex flex-col">
                    {/* 01 — Overview */}
                    <section id="overview" className="pt-14 md:pt-14 pb-14 md:pb-20 flex flex-col gap-8 md:gap-6">
                        <SectionHeader number="01" label="Overview">
                            <Heading>
                                Turning an early concept into a product experience
                            </Heading>
                        </SectionHeader>
                        <div className="flex flex-col gap-5 max-w-2xl">
                            <Body>
                                Research Care was developing a Bluetooth-enabled urine pH meter and needed a mobile app to work alongside the device.
                            </Body>
                            <Body>
                                The meter could capture a reading, but the experience around that reading was still missing. Users needed a way to connect the device, track readings over time, understand them in context and create reports they could review or share.
                            </Body>
                            <Body>
                                Working with the founder and engineering team, I helped shape how the app would work, from connecting the device and recording readings to reviewing past results and creating reports. I then translated this into the app structure, screens and key interactions.
                            </Body>
                        </div>
                    </section>

                    {/* 02 — Challenge */}
                    <section id="challenge" className="pt-14 md:pt-14 pb-14 md:pb-20 border-t border-[#e4e3de] flex flex-col gap-10 md:gap-8">
                        <SectionHeader number="02" label="Challenge">
                            <Heading>
                                Four unresolved questions defined the starting point.
                            </Heading>
                        </SectionHeader>

                        <div className="flex flex-col gap-3">
                            <ZoomImage
                                src={valuePropImage}
                                alt="Problem board and uncertainty map — mapping unknowns before defining the first product workflow"
                                className="rounded-xl border border-[#e4e3de] w-full"
                            />
                            <p className="font-grotesk text-[#6b6962] text-xs">
                                Problem Board + Uncertainty Map
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            {problemPoints.map((p) => (
                                <div
                                    key={p.number}
                                    className="bg-white rounded-xl border border-[#e4e3de] p-6 flex flex-col gap-3"
                                >
                                    <p className="font-grotesk text-[#6b6962] text-xs tracking-[0.15em]">{p.number}</p>
                                    <p className="font-wilkysta text-[#1a1916] text-xl !leading-tight">{p.title}</p>
                                    <p className="font-grotesk text-[#6b6962] text-sm leading-relaxed">{p.body}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 03 — Research (discovery, the three research tracks, experience architecture) */}
                    <section id="research" className="pt-14 md:pt-14 pb-14 md:pb-20 border-t border-[#e4e3de] flex flex-col gap-16 md:gap-24">
                        <div className="flex flex-col gap-6 md:gap-5">
                            <SectionHeader number="03" label="Research &amp; Discovery">
                                <Heading>
                                    What the research showed
                                </Heading>
                            </SectionHeader>
                            <div className="max-w-2xl">
                                <Body>
                                    Research across adjacent health products, clinical literature, Australian privacy guidance and connected-device patterns shaped decisions around product structure, reading experience, data handling and device interactions.
                                </Body>
                            </div>
                            <motion.div {...fadeUp} className="flex flex-col gap-3">
                                <ZoomImage
                                    src={RDImage}
                                    alt="Research boards — Existing Products, Clinical Context, Australian Requirements, and Connected-Device Patterns"
                                    className="rounded-xl border border-[#e4e3de] w-full"
                                />
                                <p className="font-grotesk text-[#6b6962] text-xs">
                                    Research boards — Existing Products, Clinical Context, Australian Requirements, Connected-Device Patterns
                                </p>
                            </motion.div>
                        </div>

                        {/* A plain dot marks each finding — no connecting line, no
                            01/02/03 numbering. */}
                        <div className="relative">
                            <div className="flex flex-col gap-14 md:gap-20">
                                {researchAreas.map((area) => (
                                    <motion.div key={area.number} {...fadeUp} className="relative pl-8 md:pl-10 flex flex-col gap-5">
                                        <span className="absolute left-0 top-2 w-[11px] h-[11px] rounded-full bg-phcompass-teal ring-4 ring-[#FAF6EF]" />
                                        <h3 className="font-wilkysta !leading-tight text-[#1a1916] text-2xl md:text-3xl">{area.title}</h3>
                                        <p className="font-merriweather text-[#4a4844] text-base leading-relaxed max-w-2xl">{area.description}</p>
                                        <div className="border-l-2 border-phcompass-teal/40 pl-4 flex flex-col gap-1.5 max-w-2xl">
                                            <p className="font-grotesk font-medium text-phcompass-ink text-xs tracking-[0.12em] uppercase">
                                                → Design Decision
                                            </p>
                                            <p className="font-grotesk text-[#1a1916] text-sm leading-relaxed">{area.decision}</p>
                                        </div>
                                        <p className="font-grotesk text-[#6b6962] text-xs">
                                            Evidence · {area.evidence}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* 04 — Experience Strategy (principles, mapping the product, then what changed) */}
                    {/* <section id="strategy" className="py-14 md:py-20 border-t border-[#e4e3de] flex flex-col gap-16 md:gap-24">
                        <div className="flex flex-col gap-8">
                            <SectionHeader number="04" label="Experience Strategy">
                                <Heading>
                                    Four principles shaped the product before a single screen was designed.
                                </Heading>
                            </SectionHeader>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                {experienceStrategy.map((p) => (
                                    <div key={p.number} className="bg-white rounded-xl border border-[#e4e3de] p-6 flex flex-col gap-3">
                                        <p className="font-grotesk text-[#6b6962] text-xs tracking-[0.15em]">{p.number}</p>
                                        <p className="font-wilkysta text-[#1a1916] text-xl !leading-tight">{p.title}</p>
                                        <p className="font-grotesk text-[#6b6962] text-sm leading-relaxed">{p.body}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section> */}

                    {/* 04 — The Solution (three connected workflows) */}
                    <section id="solution" className="pt-14 md:pt-14 pb-14 md:pb-20 border-t border-[#e4e3de] flex flex-col gap-16 md:gap-24">
                        <div className="flex flex-col gap-8 md:gap-6">
                            <SectionHeader number="04" label="The Solution">
                                <Heading>
                                    Translating Product Strategy into Everyday Use
                                </Heading>
                            </SectionHeader>
                            <div className="max-w-2xl">
                                <Body>
                                    The final experience was designed around three connected workflows&mdash;from
                                    understanding personal health context to tracking progress over time and sharing
                                    meaningful information with clinicians. Every interaction traces back to the
                                    challenges identified during research.
                                </Body>
                            </div>
                        </div>

                        {solutionWorkflows.map((w) => (
                            <div key={w.number} className="flex flex-col gap-6">
                                <SubHeader label={`${w.number} · ${w.title}`} accentClassName="text-phcompass-ink" />
                                <div className="max-w-2xl">
                                    <Body>{w.description}</Body>
                                </div>
                                <div className="flex flex-col gap-3">
                                    <p className="font-grotesk font-medium text-[#6b6962] text-xs tracking-[0.12em] uppercase">
                                        Why it matters
                                    </p>
                                    <ul className="flex flex-col gap-2">
                                        {w.whyItMatters.map((point) => (
                                            <li key={point} className="font-grotesk text-[#1a1916] text-sm flex gap-2.5">
                                                <span className="text-phcompass-ink shrink-0">—</span>{point}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                {solutionImages[w.number] ? (
                                    <motion.div {...fadeUp} className="flex flex-col gap-3">
                                        <ZoomImage
                                            src={solutionImages[w.number]}
                                            alt={w.imageCaption}
                                            className="rounded-xl border border-[#e4e3de] w-full"
                                        />
                                        <p className="font-grotesk text-[#6b6962] text-xs">{w.imageCaption}</p>
                                    </motion.div>
                                ) : (
                                    <ImagePlaceholder caption={w.imageCaption} />
                                )}
                            </div>
                        ))}
                    </section>

                    {/* 05 — Outcomes (results, client feedback) */}
                    <section id="outcomes" className="pt-14 md:pt-14 pb-10 border-t border-[#e4e3de] flex flex-col gap-16 md:gap-24">
                        <div className="flex flex-col gap-8 md:gap-6">
                            <SectionHeader number="05" label="Outcomes">
                                <Heading>
                                    From product concept to build-ready experience
                                </Heading>
                            </SectionHeader>
                            <div className="max-w-2xl">
                                <Body>
                                    I defined and designed the early product experience for Research Care, translating
                                    the Bluetooth pH meter concept into a structured mobile product.
                                </Body>
                            </div>
                            <div className="grid sm:grid-cols-3 gap-6">
                                {outcomeHighlights.map((h) => (
                                    <div key={h.label} className="flex flex-col gap-2">
                                        <p className="font-grotesk font-semibold text-[#1a1916] text-sm">{h.label}</p>
                                        <p className="font-merriweather text-[#4a4844] text-sm leading-relaxed">{h.body}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-[#e4e3de] pt-8 flex flex-col gap-4">
                                <p className="font-grotesk uppercase text-phcompass-ink text-[11px] tracking-[0.15em]">
                                    Client Feedback
                                </p>
                                <div className="border-l-2 border-phcompass-teal pl-6 py-2 flex flex-col gap-3">
                                    <p className="font-merriweather italic text-[#1a1916] text-lg md:text-xl leading-relaxed">
                                        &ldquo;The design required very little changes and we are still using it today.&rdquo;
                                    </p>
                                    <p className="font-grotesk font-medium text-[#6b6962] text-sm">
                                        — Research Care
                                    </p>
                                </div>
                                <Link
                                    to="/#testimonials"
                                    className="inline-flex items-center gap-1.5 font-grotesk font-semibold text-phcompass-ink text-sm hover:gap-2.5 transition-all w-fit"
                                >
                                    Read the full testimonial <span aria-hidden>→</span>
                                </Link>
                            </div>
                        </div>

                    </section>
                </main>
            </div>
            <NextProject currentSlug="phcompass" />
        </div>
    );
};

export default PHCompass;
