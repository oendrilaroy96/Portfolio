import { useRef, useMemo } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from 'react-router-dom';
import Button from "../components/button";
import { projects } from "../components/projects";


const DesignProject = () => {
    const sectionRef = useRef<HTMLDivElement | null>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end start"],
    });

    // Show only first 6 projects on landing page
    const displayedProjects = projects.slice(0, 4);

    // Generate random starting positions with more variation
    const startPositions = useMemo(() =>
        displayedProjects.map(() => {
            const corners = [
                { baseX: -1000, baseY: -700 },  // Top-left
                { baseX: 1000, baseY: -700 },   // Top-right
                { baseX: -1000, baseY: 700 },   // Bottom-left
                { baseX: 1000, baseY: 700 },    // Bottom-right
                { baseX: -1100, baseY: 0 },     // Left-middle
                { baseX: 1100, baseY: 0 },      // Right-middle
            ];

            const corner = corners[Math.floor(Math.random() * corners.length)];
            return {
                x: corner.baseX + (Math.random() - 0.5) * 200,  // Add random offset
                y: corner.baseY + (Math.random() - 0.5) * 200,
                rotate: (Math.random() - 0.5) * 90  // Random rotation -45 to 45
            };
        }), []
    );

    // Stack positions - horizontal arrangement with slight overlap, CENTERED
    const stackPositions = useMemo(() => {
        const cardWidth = 500; // Approximate card width
        const overlap = cardWidth * 0.27; // 15% overlap
        const totalWidth = cardWidth * displayedProjects.length - overlap * (displayedProjects.length - 1);
        const startX = -totalWidth / 2 + cardWidth / 2;

        return displayedProjects.map((_, i) => ({
            x: startX + i * (cardWidth - overlap),
            y: 0,  // Perfectly centered vertically
            rotate: (Math.random() - 0.5) * 30  // Random rotation -7.5 to 7.5
        }));
    }, []);

    // Grid positions - dynamically calculate based on number of projects
    const cardSize = 500; // Card size
    const gap = 80;
    const cardWithDescription = 480; // Total height including description
    const verticalGap = 80; // Gap between rows
    const gridStartY = 30; // Starting Y position for first row (below heading with proper spacing)

    const cols = 2; // Number of columns

    const gridPositions = displayedProjects.map((_, i) => {
        const row = Math.floor(i / cols);
        const col = i % cols;
        const colOffset = col - (cols - 1) / 2; // centered offset, works for any column count

        return {
            x: colOffset * (cardSize + gap),
            y: gridStartY + row * (cardWithDescription + verticalGap),
            rotate: 0
        };
    });

    return (
        <section
            id="projects"
            ref={sectionRef}
            className="relative h-auto md:h-[450vh] bg-transparent pb-16 md:pb-72"
            style={{ position: 'relative' }}
        >
            {/* Desktop/tablet: the scroll-jacked reveal below, unchanged. It depends on
                450vh of scroll (fixed 500px-wide cards, scrubbed corner-fly-in → stack →
                grid) which doesn't translate to a touch device, so mobile gets its own
                static block further down instead of trying to adapt this choreography. */}
            <div className="hidden md:flex sticky top-0 h-screen items-center justify-center overflow-visible">
                {/* Title - Appears centered, moves to top with padding when grid forms */}
                <motion.h2
                    className="absolute text-6xl md:text-9xl font-wilkysta text-spring-sky z-10 whitespace-nowrap"
                    style={{
                        opacity: useTransform(scrollYProgress, [0, 0.05], [0, 1]),
                        // Grow in, hold full size while stacked, then shrink once the grid forms (0.5-0.6) so it reads as a smaller section label
                        scale: useTransform(scrollYProgress, [0, 0.05, 0.5, 0.6], [0, 1, 1, 0.45]),
                        // Start centered (0), move to visible top position during grid formation, then scroll up with grid
                        y: useTransform(scrollYProgress, [0, 0.35, 0.5, 0.6, 0.75, 0.85], ["0px", "0px", "0px", "-300px", "-300px", "-600px"]),
                    }}
                >
                    Design Project
                </motion.h2>

                {/* Images Container */}
                <div className="absolute w-full h-full flex justify-center items-center">
                    {displayedProjects.map((project, i) => {
                        // Animation phases:
                        // 0-0.15: Images appear from corners
                        // 0.15-0.35: Move to stacked horizontal position
                        // 0.35-0.5: Stay in stack
                        // 0.5-0.6: Move to grid positions
                        // 0.6-0.75: Grid + heading visible together, reveal project info
                        // 0.75-0.85: Everything scrolls up together

                        const x = useTransform(scrollYProgress,
                            [0.05, 0.15, 0.35, 0.5, 0.6, 0.75, 0.85],
                            [startPositions[i].x, startPositions[i].x, stackPositions[i].x, stackPositions[i].x, gridPositions[i].x, gridPositions[i].x, gridPositions[i].x]
                        );

                        const y = useTransform(scrollYProgress,
                            [0.05, 0.15, 0.35, 0.5, 0.6, 0.75, 0.85],
                            [startPositions[i].y, startPositions[i].y, stackPositions[i].y, stackPositions[i].y, gridPositions[i].y, gridPositions[i].y, gridPositions[i].y - 300]
                        );

                        const rotate = useTransform(scrollYProgress,
                            [0.05, 0.15, 0.35, 0.5, 0.6],
                            [startPositions[i].rotate, startPositions[i].rotate, stackPositions[i].rotate, stackPositions[i].rotate, gridPositions[i].rotate]
                        );

                        const opacity = useTransform(scrollYProgress, [0.05, 0.12], [0, 1]);

                        const scale = useTransform(scrollYProgress,
                            [0.05, 0.15, 0.35, 0.5, 0.6],
                            [0.7, 0.7, 0.8, 0.8, 1]
                        );

                        // Card transforms to reveal footer (happens while grid is visible)
                        const cardBg = useTransform(scrollYProgress, [0.62, 0.7], ["transparent", "rgba(255, 255, 255, 0.6)"]);
                        const cardPadding = useTransform(scrollYProgress, [0.62, 0.7], ["0px", "20px"]);
                        const cardBorderRadius = useTransform(scrollYProgress, [0.62, 0.7], ["12px", "16px"]);
                        const footerOpacity = useTransform(scrollYProgress, [0.62, 0.7], [0, 1]);
                        const footerY = useTransform(scrollYProgress, [0.62, 0.7], [20, 0]);

                        return (
                            <motion.div
                                key={i}
                                className="absolute "
                                style={{ x, y, rotate, opacity, scale }}
                            >
                                {/* Single Card Container that transforms */}
                                <Link to={`/projects/${project.slug}`}>
                                    <motion.div
                                        className="backdrop-blur-sm flex flex-col cursor-pointer"
                                        style={{
                                            backgroundColor: cardBg,
                                            padding: cardPadding,
                                            borderRadius: cardBorderRadius,
                                            gap: footerOpacity.get() > 0 ? "24px" : "0px"
                                        }}
                                    >
                                        {/* Image Container */}
                                        <div className={`overflow-hidden rounded-xl ${project.borderColor} border`}>
                                            <motion.img
                                                src={project.image}
                                                alt={project.name}
                                                className="w-[500px] h-96 object-cover bg-[#F4F0EB]"
                                                whileHover={{ scale: 1.05 }}
                                                transition={{ duration: 0.3 }}
                                            />
                                        </div>

                                        {/* Project Info Footer - Reveals in place */}
                                        <motion.div
                                            className="space-y-4 w-full px-0"
                                            style={{
                                                opacity: footerOpacity,
                                                y: footerY
                                            }}
                                        >
                                            <h3 className="text-2xl font-medium">{project.name}</h3>
                                            <div className="flex flex-row justify-between items-end text-sm md:text-base">
                                                <p>{project.description}</p>
                                                <p>{project.year}</p>
                                            </div>
                                        </motion.div>
                                    </motion.div>
                                </Link>

                            </motion.div>
                        );
                    })}

                </div>
                {/* View all Projects button - appears when grid is fully visible and stays */}
                <motion.div
                    className="absolute flex justify-center w-full"
                    style={{
                        opacity: useTransform(scrollYProgress, [0.65, 0.75], [0, 1]),
                        // Position below grid and stay there
                        y: useTransform(scrollYProgress, [0.65, 0.75], ["680px", "650px"])
                    }}
                >
                    <Link to="/projects">
                        <Button text="View All Projects" />
                    </Link>
                </motion.div>
            </div>

            {/* Mobile: magazine-style editorial index — masthead heading, numbered rows
                with a small thumbnail, name, description/year, and an arrow. Normal
                document flow, no scroll-jacking. */}
            <div className="md:hidden px-5 pt-20">
                <div className="flex flex-col gap-1 mb-8">
                    <p className="font-grotesk uppercase text-xs tracking-[0.25em] text-coral-ink">Selected Work</p>
                    <h2 className="font-wilkysta text-4xl text-spring-sky !leading-tight">Design Project</h2>
                </div>

                <div className="flex flex-col border-t border-black/10">
                    {displayedProjects.map((project) => (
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

                <Link to="/projects" className="block w-fit mx-auto mt-10">
                    <Button text="View All Projects" />
                </Link>
            </div>
        </section>
    );
};

export default DesignProject;