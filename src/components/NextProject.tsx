import { Link } from 'react-router-dom';
import { projects } from './projects';

// Sits at the foot of every case study, between the page's own content and
// the global Footer — keeps visitors moving through the work instead of
// dead-ending. Cycles through the shared `projects` list order in both
// directions, wrapping from the last project back to the first and vice versa.
const NextProject = ({ currentSlug }: { currentSlug: string }) => {
    const index = projects.findIndex((p) => p.slug === currentSlug);
    if (index === -1) return null;
    const next = projects[(index + 1) % projects.length];
    const prev = projects[(index - 1 + projects.length) % projects.length];
    // Only two other projects exist (or just one) — showing the same project
    // as both "previous" and "next" would look like a bug, so drop "previous".
    const showPrev = prev.slug !== next.slug && prev.slug !== currentSlug;

    return (
        <section className="w-full bg-[#FAF6EF] px-6 md:px-16 py-10 md:py-14 border-t border-[#e4e3de] max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row items-center md:items-stretch justify-between gap-6 md:gap-8">
                {showPrev ? (
                    <Link
                        to={`/projects/${prev.slug}`}
                        className="group flex items-center gap-3 md:gap-4"
                    >
                        <span aria-hidden className="text-[#6b6962] group-hover:text-coral-ink group-hover:-translate-x-1 transition-all text-base shrink-0">←</span>
                        <div className="flex flex-col gap-1 min-w-0">
                            <p className="font-grotesk uppercase text-[10px] tracking-[0.2em] text-coral-ink">Previous Project</p>
                            <h2 className="font-wilkysta text-lg md:text-xl text-spring-sky !leading-tight truncate">{prev.name}</h2>
                        </div>
                        <div className={`w-12 h-fit md:w-14 md:h-fit shrink-0 rounded-lg overflow-hidden border ${prev.borderColor} bg-[#F4F0EB]`}>
                            <img
                                src={prev.image}
                                alt={prev.name}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        </div>
                    </Link>
                ) : <div />}

                <Link
                    to={`/projects/${next.slug}`}
                    className="group flex items-center justify-end gap-3 md:gap-4"
                >
                    <div className={`w-12 h-fit md:w-14 md:h-fit shrink-0 rounded-lg overflow-hidden border ${next.borderColor} bg-[#F4F0EB]`}>
                        <img
                            src={next.image}
                            alt={next.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    </div>
                    <div className="flex flex-col gap-1 min-w-0">
                        <p className="font-grotesk uppercase text-[10px] tracking-[0.2em] text-coral-ink">Next Project</p>
                        <h2 className="font-wilkysta text-lg md:text-xl text-spring-sky !leading-tight truncate">{next.name}</h2>
                    </div>
                    <span aria-hidden className="text-[#6b6962] group-hover:text-coral-ink group-hover:translate-x-1 transition-all text-base shrink-0">→</span>
                </Link>
            </div>
        </section>
    );
};

export default NextProject;
