import { motion } from "framer-motion";

interface GalleryImage {
    src: string;
    alt: string;
}

interface ProjectGalleryProps {
    title?: string;
    images: GalleryImage[];
    columns?: 1 | 2 | 3;
}

const ProjectGallery = ({ title, images, columns = 2 }: ProjectGalleryProps) => {
    const columnClasses = {
        1: 'grid-cols-1',
        2: 'grid-cols-1 md:grid-cols-2',
        3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className='space-y-6 py-10'
        >
            {title && (
                <h2 className="font-wilkysta text-3xl md:text-4xl text-coral-text text-center">{title}</h2>
            )}
            <div className={`grid ${columnClasses[columns]} gap-6`}>
                {images.map((image, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="rounded-2xl overflow-hidden border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent p-3 shadow-xl hover:shadow-2xl transition-shadow duration-300"
                    >
                        <img
                            src={image.src}
                            alt={image.alt}
                            className="w-full h-auto rounded-lg"
                        />
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

export default ProjectGallery;
