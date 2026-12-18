import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Heading } from "./CaseStudyTypography";

interface ProjectHeroProps {
    title: string;
    overview: string;
    image: string;
}

const ProjectHero = ({ title, overview, image }: ProjectHeroProps) => {
    const ref = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "center center"],
    });

    const rotateX = useTransform(scrollYProgress, [0, 1], [75, 0]);
    const y = useTransform(scrollYProgress, [0, 1], [150, 0]);
    const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

    return (
        <>
            <Heading level={1} colorClassName="text-coral-text" className="text-center w-full pb-12">
                {title}
            </Heading>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className='space-y-8 w-full md:w-2/3 mx-auto pt-8'
            >
                <p className='text-base md:text-lg font-light text-center text-gray-700'>{overview}</p>
            </motion.div>
            <div ref={ref} className="h-[100vh] flex items-center justify-center overflow-hidden">
                <motion.img
                    src={image}
                    alt={title}
                    className="max-w-5xl w-full mx-auto h-full object-contain"
                    style={{
                        rotateX,
                        y,
                        opacity,
                        transformPerspective: "1000px",
                    }}
                />
            </div>
        </>
    );
};

export default ProjectHero;
