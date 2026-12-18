import { motion } from 'framer-motion';

interface Project {
    id: number;
    name: string;
    image: string;
    description: string;
    year: number;
    link: string;
    badgeImage?: string;
    borderColor: string;
}

const ProjectCard = ({ project }: { project: Project }) => {
    return (
        <div className='bg-white/60 backdrop-blur-sm rounded-2xl p-5 gap-6 flex flex-col items-center justify-center overflow-hidden'>
            <div className={`h-full w-full overflow-hidden rounded-xl border ${project.borderColor}`}>
                <motion.img
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    src={project.image}
                    alt={project.name}
                    className="w-full full object-center object-cover bg-[#F4F0EB] aspect-square"
                />
            </div>
            <div className='space-y-4 w-full'>
                <motion.h3
                    className="text-2xl font-medium"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.25 }}
                    transition={{ duration: 0.5 }}
                >
                    {project.name}
                </motion.h3>
                <div className="flex flex-row justify-between items-end text-sm md:text-base">
                    <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false, amount: 0.25 }}
                        transition={{ duration: 0.5 }}
                    >
                        {project.description}
                    </motion.p>
                    <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false, amount: 0.25 }}
                        transition={{ duration: 0.5 }}
                    >
                        {project.year}
                    </motion.p>
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;
