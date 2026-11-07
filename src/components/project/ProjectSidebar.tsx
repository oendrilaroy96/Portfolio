import { motion } from "framer-motion";
import Button from "../design-system/Button";

interface ProjectDetail {
    label: string;
    value: string;
}

interface ProjectSidebarProps {
    details: ProjectDetail[];
    websiteUrl?: string;
}

const ProjectSidebar = ({ details, websiteUrl }: ProjectSidebarProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className='w-full md:w-1/3'
        >
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-6 md:p-8 backdrop-blur-sm border border-primary/20 sticky top-24">
                {details.map((detail, index) => (
                    <div key={index} className="flex border-b border-primary/30 py-4 justify-between flex-row">
                        <div className="font-medium text-gray-800">{detail.label}</div>
                        <div className="font-light text-gray-600 text-right">{detail.value}</div>
                    </div>
                ))}
                {websiteUrl && (
                    <a href={websiteUrl} target='_blank' rel="noopener noreferrer" className='block mt-8'>
                        <Button
                            variant="primary"
                            size="md"
                            className="w-full"
                            icon={
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
                                    <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M3 12.013L20.789 12m-6.776 7L21 12l-6.988-7" strokeWidth="1.5" />
                                </svg>
                            }
                        >
                            Visit Website
                        </Button>
                    </a>
                )}
            </div>
        </motion.div>
    );
};

export default ProjectSidebar;
