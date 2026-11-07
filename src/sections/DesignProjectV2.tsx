import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { projects } from '../components/projects';
import Button from '../components/design-system/Button';

// Redesigned "Design Project" section — asymmetric two-up layout (narrower
// square card left, taller portrait card right), matching the reference the
// user shared, re-skinned with the site's own type/colour.
// Picked by slug so adding or reordering projects doesn't change the homepage.
const bySlug = (slug: string) => projects.find((p) => p.slug === slug) ?? projects[0];
const featured = [
    { ...bySlug('mindlabs'), size: 'small' as const, imgPosition: '0% 50%' },
    { ...bySlug('superatom'), size: 'large' as const, imgPosition: '50% 50%' },
];

const DesignProjectV2 = () => {
    return (
        <section id="projects" className="w-full px-6 xs:px-4 md:px-16 pt-10 pb-10 md:pt-16 md:pb-20 overflow-hidden">
            <div className="text-center mb-12">
                <h2 className="font-wilkysta text-4xl xs:text-3xl md:text-[52px] text-spring-sky !leading-none">
                    Design Project
                </h2>
                <p className="font-grotesk text-sm text-[#6b6962] mt-2 md:mt-3">
                    Featured projects
                </p>
            </div>

            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-10 md:gap-x-[120px] items-start">
                {featured.map((project, i) => (
                    <Link
                        key={project.id}
                        to={`/projects/${project.slug}`}
                        className={`group ${i === 0 ? 'order-2 md:order-none' : 'order-1 md:order-none md:pt-16'}`}
                    >
                        <motion.div
                            className="flex flex-col gap-4"
                            initial={{ opacity: 0, scale: 0.82 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: false, amount: 0.3 }}
                            transition={{ duration: 0.9, delay: i * 0.2, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <div data-cat-anchor={project.slug === 'superatom' ? 'card' : undefined} className={`relative w-full rounded-xl overflow-hidden border ${project.borderColor} ${project.size === 'small' ? 'aspect-[4/3] md:aspect-square' : 'aspect-[4/3]'}`}>
                                <img
                                    src={project.image}
                                    alt={project.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    style={{ objectPosition: project.imgPosition }}
                                />
                                <div className="hidden md:flex absolute inset-0 items-center justify-center bg-[#1a1916]/35 backdrop-blur-sm opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                    <span className="font-grotesk uppercase text-xs tracking-[0.1em] font-medium text-[#FAF6EF] border border-[#FAF6EF] rounded-full px-5 py-2.5">
                                        View project
                                    </span>
                                </div>
                            </div>
                            <div className="flex justify-between items-center gap-3">
                                <p className="font-merriweather text-lg text-[#1a1916] !leading-none">
                                    {project.name}
                                </p>
                                <p className="font-grotesk text-xs md:text-sm text-[#5f5f5f] whitespace-nowrap">
                                    {`{${project.description}}`}
                                </p>
                            </div>
                        </motion.div>
                    </Link>
                ))}
            </div>

            <div className="max-w-5xl mx-auto mt-14 md:mt-16">
                <Link to="/projects" className="inline-block">
                    <Button variant="primary" icon={<span>→</span>}>
                        The rest of it
                    </Button>
                </Link>
            </div>
        </section>
    );
};

export default DesignProjectV2;
