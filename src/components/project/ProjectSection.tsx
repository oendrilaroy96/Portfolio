import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ProjectSectionProps {
    title: string;
    children: ReactNode;
}

const ProjectSection = ({ title, children }: ProjectSectionProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className='space-y-8'
        >
            <h1 className="font-wilkysta text-4xl md:text-5xl text-coral-text">{title}</h1>
            <div className="text-base md:text-lg font-light text-gray-700 space-y-4">
                {children}
            </div>
        </motion.div>
    );
};

export default ProjectSection;
