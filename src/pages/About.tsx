import { motion } from 'framer-motion';
import ExperienceRoad from '../components/ExperienceRoad';
import PeekCat from '../components/PeekCat';
import SkillsMarquee from '../components/SkillsMarquee';
import MeImg from '../assets/About/palace.webp';
import CatImg from '../assets/About/cat-closeup.webp';
import LaptopImg from '../assets/About/laptop-smoothie.webp';
import BalconyImg from '../assets/About/balcony-dog.webp';
import CoffeeImg from '../assets/About/coffee-latte.webp';
import usePageMeta from '../components/usePageMeta';

/**
 * About page — built 1:1 against the Figma "About" frame (node 139:26).
 * Desktop positions are absolute px offsets from the collage centre line,
 * matching the Figma geometry exactly (1512px reference frame, card centred).
 */

const TAGS = ['Product Design', 'UX Strategy', 'Interaction Design', 'UI Design', 'Design Systems', 'Prototyping', 'Frontend Development'];

const STATS = [
    { value: '4+', label: 'Years Experience' },
    { value: '10+', label: 'Projects' },
    { value: '15+', label: 'Satisfied Clients' },
];

const EXPERIENCE = [
    { period: 'Aug 2025 - Oct 2026', company: 'Mindlabs', role: 'UI/UX Designer', description: 'Designed product experiences and brand systems.' },
    { period: 'Mar 2025 - Present', company: 'Freelance', role: 'UX/UI Designer & Website Developer', description: 'Designed websites and digital products for clients.' },
    { period: 'Mar 2022 - Feb 2025', company: 'Brokenatom', role: 'UX/UI Designer & Front-End Developer', description: 'Designed interfaces and built responsive web experiences.' },
    { period: 'May 2021 - Mar 2022', company: 'Compass Group', role: 'Guest Relations Executive', description: 'Coordinated guest relations and service operations.' },
    { period: 'Jul 2018 - Dec 2020', company: 'ITC Kohenur', role: 'Guest Service Associate', description: 'Managed guest experience and hotel operations.' },
];

const fadeUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
};

// Drag-and-release "pull" — the emoji follows the cursor while held, then
// snaps back to its resting spot with a springy overshoot on release.
const ELASTIC_DRAG = {
    drag: true,
    dragSnapToOrigin: true,
    dragElastic: 0.6,
    dragTransition: { bounceStiffness: 400, bounceDamping: 8 },
    whileDrag: { scale: 1.3, cursor: 'grabbing' },
    style: { cursor: 'grab' },
};

// Polaroid frame: white card, 2px padding, soft shadow (per Figma).
// Hovering lifts it above its overlapping neighbours.
const Polaroid = ({
    className,
    style,
    children,
    decoration,
}: {
    className?: string;
    style?: React.CSSProperties;
    children: React.ReactNode;
    decoration?: React.ReactNode;
}) => (
    <div
        className={`bg-white rounded-md shadow-md p-[2px] transition-transform duration-200 hover:z-40 hover:scale-110 hover:shadow-xl ${className ?? ''}`}
        style={style}
    >
        <div className="w-full h-full rounded-[4px] overflow-hidden">{children}</div>
        {decoration}
    </div>
);

const About = () => {
    usePageMeta('About | Oendrila Roy', 'UI/UX designer and frontend developer with 4+ years of experience across websites, digital products, dashboards and brand systems. Background in hospitality.');
    return (
        <div id="about" className="min-h-screen overflow-x-hidden">
            {/* ---- Collage (736px tall on desktop, per Figma) ---- */}
            <motion.div
                {...fadeUp}
                transition={{ duration: 0.6 }}
                className="relative mx-auto w-full max-w-[1512px] md:h-[736px] px-6 xs:px-4 md:px-0 pt-6 md:pt-0 flex flex-col md:flex-row items-center justify-center"
            >
                {/* Main card — centred, y124, 366x495 */}
                <div className="relative w-full max-w-[366px] mx-auto md:mx-0 h-fit bg-white rounded-2xl shadow-xl overflow-hidden z-10">
                    <div className="py-6">
                        <h1 className="font-merriweather text-[32px] xs:text-2xl text-spring-sky text-center justify-center leading-10">
                            About Me
                        </h1>
                        <p className="text-center text-sm text-spring-sky mt-2">
                            The person behind the pixels
                        </p>
                    </div>

                    <div className="h-[280px] md:h-[380px] bg-primary/40">
                        <img src={MeImg} alt="Oendrila Roy" className="w-full h-full object-cover object-bottom" />
                    </div>
                </div>

                {/* Left emoji stack — x518, y214, 28px icons, 24px gaps */}
                <div
                    className="hidden md:flex flex-col gap-6 absolute top-[214px] text-[32px] leading-8 select-none"
                    style={{ left: 'calc(50% - 260px)' }}
                >
                    <motion.span {...ELASTIC_DRAG} role="img" aria-label="cat">🐈</motion.span>
                    <motion.span {...ELASTIC_DRAG} role="img" aria-label="yoga">🧘</motion.span>
                    <motion.span {...ELASTIC_DRAG} role="img" aria-label="dog">🐕</motion.span>
                </div>

                {/* Top-right polaroid cluster */}
                <Polaroid
                    className="hidden md:block absolute w-28 h-28 rotate-[-6deg] z-20"
                    style={{ left: 'calc(50% + 229px)', top: 144 }}
                    decoration={
                        <span
                            className="absolute -top-4 left-16 text-3xl rotate-[70deg] select-none pointer-events-none"
                            role="img"
                            aria-label="paperclip"
                        >
                            📎
                        </span>
                    }
                >
                    <img src={CatImg} alt="My cat" className="w-full h-full object-cover object-bottom" />

                </Polaroid>
                <Polaroid
                    className="hidden md:block absolute w-[93px] h-[125px] rotate-[3deg] z-30"
                    style={{ left: 'calc(50% + 169px)', top: 216 }}
                >
                    <img src={LaptopImg} alt="laptop & smoothie" className="w-full h-full object-cover" />

                </Polaroid>
                <Polaroid
                    className="hidden md:block absolute w-[126px] h-28 rotate-[-2deg] z-10"
                    style={{ left: 'calc(50% + 293px)', top: 218 }}
                >
                    <img src={BalconyImg} alt="balcony & dog" className="w-full h-full object-cover" />

                </Polaroid>

                {/* Bottom-left latte polaroid — behind the sticky note */}
                <Polaroid
                    className="hidden md:block absolute w-[125px] h-[125px] rotate-[8deg] z-10"
                    style={{ left: 'calc(50% - 412px)', top: 530 }}
                >
                    <img src={CoffeeImg} alt="coffee latte" className="w-full h-full object-cover object-bottom" />

                </Polaroid>

                {/* Sticky-note CTA (desktop) — x404, y469, 240 wide */}
                <div className="hidden md:block md:absolute md:left-[calc(50%-352px)] md:top-[469px] w-[240px] bg-white rounded-xl shadow-md p-4 z-20">
                    <motion.span
                        {...ELASTIC_DRAG}
                        className="absolute -top-4 left-[31px] text-[22px] select-none"
                        role="img"
                        aria-label="pin"
                    >
                        📌
                    </motion.span>
                    <p className="text-base text-spring-sky leading-snug font-light">
                        Love great design or good coffee? Let&rsquo;s chat about your brand&rsquo;s next chapter!
                    </p>
                    <a
                        href="mailto:oendrilaroy96@gmail.com?subject=Project%20enquiry"
                        className="mt-4 inline-flex items-center gap-2 text-sm text-gray-800 hover:underline"
                    >
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-coral text-white">
                            <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3">
                                <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1.4 2L12 12.2 19.6 7H4.4ZM20 8.4l-7.43 5.08a1 1 0 0 1-1.14 0L4 8.4V17h16V8.4Z" />
                            </svg>
                        </span>
                        Email me
                    </a>
                </div>

                {/* ---- Mobile collage (stacked below main card) ---- */}
                <div className="md:hidden w-full max-w-[366px] mt-6">
                    {/* Column 1: emoji stack — Column 2: coffee latte polaroid + sticky-note CTA (absolute) */}
                    <div className="flex items-start gap-6">
                        <div className="flex flex-col gap-5 pt-2 text-[28px] leading-7 select-none">
                            <motion.span {...ELASTIC_DRAG} role="img" aria-label="cat">🐈</motion.span>
                            <motion.span {...ELASTIC_DRAG} role="img" aria-label="yoga">🧘</motion.span>
                            <motion.span {...ELASTIC_DRAG} role="img" aria-label="dog">🐕</motion.span>
                        </div>

                        <div className="relative flex-1 min-h-[150px] pr-8">
                            <Polaroid className="absolute left-0 bottom-0 w-[100px] h-[100px] rotate-[8deg] z-10">
                                <img src={CoffeeImg} alt="coffee latte" className="w-full h-full object-cover object-bottom" />
                            </Polaroid>

                            {/* left+right (no fixed width) lets this shrink on narrow
                                screens instead of overflowing; max-w keeps it at the
                                intended 230px everywhere it actually fits. */}
                            <div className="absolute left-[50px] right-2 max-w-[230px] bottom-0 bg-white rounded-xl shadow-md p-4 z-20">
                                <motion.span
                                    {...ELASTIC_DRAG}
                                    className="absolute -top-4 left-[31px] text-[20px] select-none"
                                    role="img"
                                    aria-label="pin"
                                >
                                    📌
                                </motion.span>
                                <p className="text-sm text-spring-sky leading-snug font-light">
                                    Love great design or good coffee? Let's chat about your brand's next chapter!
                                </p>
                                <a
                                    href="mailto:oendrilaroy96@gmail.com?subject=Project%20enquiry"
                                    className="mt-3 inline-flex items-center gap-2 text-sm text-gray-800 hover:underline"
                                >
                                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-coral text-white">
                                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3">
                                            <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1.4 2L12 12.2 19.6 7H4.4ZM20 8.4l-7.43 5.08a1 1 0 0 1-1.14 0L4 8.4V17h16V8.4Z" />
                                        </svg>
                                    </span>
                                    Email me
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Coffee + croissant — x1006/1078, y475/500 */}
                <motion.span
                    {...ELASTIC_DRAG}
                    className="hidden md:block absolute text-[72px] leading-none select-none"
                    style={{ left: 'calc(50% + 250px)', top: 475, rotate: -14, ...ELASTIC_DRAG.style }}
                    role="img"
                    aria-label="coffee"
                >
                    ☕
                </motion.span>
                <motion.span
                    {...ELASTIC_DRAG}
                    className="hidden md:block absolute text-5xl leading-none select-none"
                    style={{ left: 'calc(50% + 322px)', bottom: 420, rotate: 92, ...ELASTIC_DRAG.style }}
                    role="img"
                    aria-label="croissant"
                >
                    🥐
                </motion.span>
            </motion.div>

            {/* ---- Bio (800px column, centred; text 28px spring-sky) ---- */}
            <div className="mx-auto w-full max-w-[800px] px-6 xs:px-4 md:px-0 mt-16">
                <motion.div
                    {...fadeUp}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="space-y-8 text-base md:text-[28px] leading-[1.4] text-spring-sky font-light"
                >
                    <p>
                        <span className="font-medium">Who am I and what do I do?</span>{' '}
                        I'm a product designer with 4+ years of experience working across digital products, enterprise platforms, dashboards, websites, and customer-facing experiences.
                    </p>
                    <p>
                        My work spans product thinking, UX, interaction design, design systems, and frontend implementation. I work from early problem definition through design and launch, making sure user needs, business goals, and technical constraints stay aligned.
                    </p>
                </motion.div>

                {/* Tags — 4 equal pills, 40px tall, coral outline */}
                <motion.div
                    {...fadeUp}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mt-12 md:mt-[72px]"
                >
                    <p className="font-grotesk text-sm uppercase tracking-wide text-[#6b6962] mb-3">
                        Skills
                    </p>
                    <div className="md:hidden">
                        <SkillsMarquee items={TAGS} />
                    </div>
                    <div className="hidden md:flex flex-wrap gap-3">
                        {TAGS.map((tag) => (
                            <span
                                key={tag}
                                className="h-10 px-5 inline-flex items-center justify-center rounded-full border border-coral text-[15px] text-gray-800 bg-white"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </motion.div>

                {/* Stats — 3 white cards, coral border; compact 3-up grid on mobile, full 138px cards from sm: up */}
                <motion.div
                    {...fadeUp}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="grid grid-cols-3 gap-2 sm:gap-4 mt-[22px]"
                >
                    {STATS.map((stat) => (
                        <div
                            key={stat.label}
                            className="h-auto sm:h-[138px] bg-white border border-coral rounded-xl p-2 sm:p-5 flex flex-col items-center sm:items-stretch justify-center sm:justify-between gap-1 sm:gap-0 text-center sm:text-left"
                        >
                            <div className="font-merriweather font-bold text-2xl sm:text-[42px] leading-none text-garden">{stat.value}</div>
                            <div className="text-xs sm:text-lg text-gray-800">{stat.label}</div>
                        </div>
                    ))}
                </motion.div>

                {/* Second bio block */}
                <motion.div
                    {...fadeUp}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mt-12 md:mt-[72px] space-y-8 text-base md:text-[28px] leading-[1.4] text-spring-sky font-light"
                >
                    <p>
                        <span className="font-medium">What has shaped my experience?</span>{' '}
                        I've worked with startups, agencies, and independent teams across different stages of product development. That has taught me how to work through ambiguity, adapt quickly, and balance user needs, business goals, and implementation realities.
                    </p>
                    <p>
                        Before transitioning into design, I spent almost four years working in hospitality. That experience shaped the way I think about service, communication, attention to detail, and the complete customer experience — perspectives I still bring into my product work today.
                    </p>
                </motion.div>
            </div>

            {/* ---- Experience (winding-road scroll timeline, oldest to newest) ---- */}
            <div className="mx-auto w-full max-w-[1080px] px-6 xs:px-4 md:px-0 mt-24 md:mt-[216px] pb-24 md:pb-36">
                <motion.h2
                    {...fadeUp}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="font-merriweather font-semibold text-4xl xs:text-3xl md:text-[54px] leading-tight text-garden text-center"
                >
                    Experience
                </motion.h2>
                {/* the cat peeks over the top border of the timeline card */}
                <div className="relative mt-14 md:mt-16">
                    <PeekCat className="right-3 md:right-16" />
                    <ExperienceRoad milestones={[...EXPERIENCE].reverse()} avatarSrc={MeImg} />
                </div>
            </div>
        </div>
    );
};

export default About;
