import { Link } from 'react-router-dom';
import { projects } from '../components/projects';
import WorkGrid from '../components/WorkGrid';
import Button from '../components/design-system/Button';

// Home page "Work" section: the four newest projects in the shared two-column grid.
const featured = projects.slice(0, 4);

const DesignProjectV2 = () => (
    <section id="projects" className="w-full max-w-[1152px] mx-auto px-6 xs:px-4 md:px-16 pt-10 pb-10 md:pt-16 md:pb-20 overflow-hidden">
        <div className="text-center mb-24">
            <h2 className="font-wilkysta text-4xl xs:text-3xl md:text-[40px] text-spring-sky !leading-none">
                My Work
            </h2>
        </div>

        <WorkGrid items={featured} />

        <div className="mt-14 md:mt-16">
            <Link to="/work" className="inline-block">
                <Button variant="primary" icon={<span>→</span>}>
                    The rest of it
                </Button>
            </Link>
        </div>
    </section>
);

export default DesignProjectV2;
