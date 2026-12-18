import { projects } from '../components/projects';
import WorkGrid from '../components/WorkGrid';
import usePageMeta from '../components/usePageMeta';

// The Work page: every project in the same two-column cover grid as the home page.
const ProjectsPage = () => {
    usePageMeta('Work | Oendrila Roy', 'Selected work by Oendrila Roy: websites, Shopify stores, brand systems and product design case studies.');
    return (
        <section className="min-h-screen w-full max-w-[1152px] mx-auto px-6 xs:px-4 md:px-16 pt-16 pb-16 md:pt-24 md:pb-24 overflow-hidden">
            <div className="text-center mb-16 md:mb-24">
                <h1 className="font-wilkysta text-4xl xs:text-3xl md:text-[40px] text-spring-sky !leading-none">Work</h1>
            </div>
            <WorkGrid items={projects} stagger={false} />
        </section>
    );
};

export default ProjectsPage;
