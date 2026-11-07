import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../components/projects';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import usePageMeta from '../components/usePageMeta';

const fadeUp = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.6, ease: 'easeOut' as const },
};

// Dot colour per status. A label that isn't listed here renders as a plain
// pill with no dot, which is the right treatment for one-off labels.
const STATUS_DOT: Record<string, string> = {
    Live: 'bg-[#5C7A4C]',
    'Coming soon': 'bg-[#d9a441]',
    'In progress': 'bg-[#d9a441]',
};

// The floating preview is centred on the cursor, so the offset is half its size.
const PREVIEW_W = 260;
const PREVIEW_H = 180;

const ProjectsPage = () => {
    usePageMeta('Projects | Oendrila Roy', 'Selected work by Oendrila Roy: websites, Shopify stores, brand systems and product design case studies.');
    const [hovered, setHovered] = useState<number | null>(null);
    const previewRef = useRef<HTMLDivElement>(null);

    // gsap.quickTo hands back a reusable tween function tuned for exactly this —
    // high-frequency position updates (mousemove) that should trail the cursor
    // with inertia instead of snapping straight to it.
    const quickX = useRef<ReturnType<typeof gsap.quickTo> | null>(null);
    const quickY = useRef<ReturnType<typeof gsap.quickTo> | null>(null);

    useEffect(() => {
        if (!previewRef.current) return;
        quickX.current = gsap.quickTo(previewRef.current, 'x', { duration: 0.5, ease: 'power3' });
        quickY.current = gsap.quickTo(previewRef.current, 'y', { duration: 0.5, ease: 'power3' });
    }, []);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        quickX.current?.(e.clientX - PREVIEW_W / 2);
        quickY.current?.(e.clientY - PREVIEW_H / 2);
    };

    // The tween holds the position the last hover left it at, so without a jump
    // the preview glides in from that stale spot. `gsap.set` places it under the
    // cursor on the very frame it appears; a quick pop then sells the reveal.
    const handleRowEnter = (e: React.MouseEvent<HTMLAnchorElement>, index: number) => {
        if (!previewRef.current) return;
        if (hovered === null) {
            gsap.set(previewRef.current, { x: e.clientX - PREVIEW_W / 2, y: e.clientY - PREVIEW_H / 2 });
        }
        gsap.fromTo(
            previewRef.current,
            { opacity: hovered === null ? 0 : 1, scale: hovered === null ? 0.85 : 0.94 },
            { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(1.7)' }
        );
        setHovered(index);
    };

    const handleContainerLeave = () => {
        setHovered(null);
        if (previewRef.current) {
            gsap.to(previewRef.current, { opacity: 0, scale: 0.85, duration: 0.25, ease: 'power2.in' });
        }
    };

    const activeProject = hovered !== null ? projects[hovered] : null;

    return (
        <div className="min-h-screen px-6 xs:px-4 md:px-10 xl:px-20 py-16 md:py-24 max-w-[1400px] mx-auto">
            {/* Masthead */}
            <motion.div {...fadeUp} className="pb-8 md:pb-12 mb-8 md:mb-12">
                <div className="flex items-center justify-between mb-6 md:mb-8">
                    <p className="font-grotesk uppercase text-xs tracking-[0.2em] text-[#6b6962]">Selected Work</p>
                    <div className="flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                        </span>
                        <p className="font-grotesk uppercase text-xs tracking-wide text-[#71717B]">Available for Work</p>
                    </div>
                </div>
                <p className="font-merriweather text-base md:text-lg text-[#4a4844] max-w-2xl leading-relaxed">
                    On this page, you&rsquo;ll find a collection of my recent websites and digital product designs. Each project shows how I approach usability, visual clarity, and problem-solving.
                </p>
            </motion.div>

            {/* Editorial index (desktop/tablet) — hover-driven: status/tag pills per row,
                plus the cursor-following preview below. Hover has no equivalent on touch,
                so mobile gets its own simpler block instead of this one. */}
            <div
                className="hidden md:flex md:flex-col md:gap-3"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleContainerLeave}
            >
                {projects.map((project, index) => (
                    <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.5, delay: index * 0.04, ease: 'easeOut' }}
                    >
                        <Link
                            to={`/projects/${project.slug}`}
                            onMouseEnter={(e) => handleRowEnter(e, index)}
                            className="group flex items-start md:items-center gap-4 md:gap-8 py-6 md:py-7 px-2 md:px-4 -mx-2 md:-mx-4 rounded-lg bg-[#F4F0EB]/70 hover:bg-[#F4F0EB] transition-colors"
                        >
                            <div className="flex-1 min-w-0 flex flex-col gap-3">
                                <h3 className="font-wilkysta text-xl sm:text-2xl md:text-[28px] !leading-tight text-[#1a1916] group-hover:text-coral-ink transition-colors">
                                    {project.name}
                                </h3>
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F0EB] border border-[#e4e3de] px-2.5 py-1 font-grotesk text-[11px] text-[#4a4844]">
                                        {STATUS_DOT[project.status] && (
                                            <span className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[project.status]}`} />
                                        )}
                                        {project.status}
                                    </span>
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="rounded-full bg-[#F4F0EB] border border-[#e4e3de] px-2.5 py-1 font-grotesk text-[11px] text-[#6b6962]"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="flex items-center gap-4 md:gap-8 shrink-0 pt-1 md:pt-0">
                                <span className="hidden md:block font-grotesk text-sm text-[#6b6962] text-right">
                                    {project.description}
                                </span>
                                <svg
                                    className="w-5 h-5 text-[#6b6962] group-hover:text-coral-ink group-hover:translate-x-1 transition-all duration-300 shrink-0"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden
                                >
                                    <path d="M5 12h14M13 6l6 6-6 6" />
                                </svg>
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </div>

            {/* Mobile: magazine-style editorial index — same pattern as the homepage's
                Design Project section (numbered rows, thumbnail, name, description/year,
                arrow). No hover here, so it skips the status/tag pills and cursor preview
                that only make sense with a mouse, and shows the thumbnail up front instead. */}
            <div className="md:hidden flex flex-col border-t border-black/10">
                {projects.map((project) => (
                    <Link
                        key={project.id}
                        to={`/projects/${project.slug}`}
                        className="flex items-center gap-4 py-5 border-b border-black/10"
                    >
                        <div className={`w-20 h-16 shrink-0 overflow-hidden rounded-lg border ${project.borderColor} bg-[#F4F0EB]`}>
                            <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <h3 className="font-wilkysta text-xl !leading-tight truncate">{project.name}</h3>
                            <p className="font-grotesk text-xs text-[#6b6962] mt-0.5 truncate">
                                {project.description} · {project.year}
                            </p>
                        </div>
                        <span aria-hidden className="text-black/30 text-lg shrink-0">→</span>
                    </Link>
                ))}
            </div>

            {/* Cursor-following preview (pointer devices only) — position (x/y) and
                the show/hide pop are both driven by gsap directly on this node via
                refs, rather than through React state, so high-frequency mousemove
                updates never trigger a re-render. */}
            <div
                ref={previewRef}
                className="pointer-events-none fixed top-0 left-0 z-50 hidden lg:block opacity-0 rounded-xl overflow-hidden bg-[#F4F0EB] shadow-xl shadow-black/10"
                style={{ width: PREVIEW_W, height: PREVIEW_H }}
            >
                {activeProject && (
                    <img
                        src={activeProject.image}
                        alt=""
                        className="w-full h-full object-cover"
                    />
                )}
            </div>
        </div>
    );
};

export default ProjectsPage;
